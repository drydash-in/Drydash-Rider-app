import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { API_V1_BASE_URL } from "@/constants/apiConfig";

export type CallStatus =
  | "initiated"
  | "queued"
  | "ringing"
  | "in_progress"
  | "completed"
  | "failed"
  | "busy"
  | "no_answer"
  | "cancelled";

export const TERMINAL_CALL_STATUSES: CallStatus[] = [
  "completed",
  "failed",
  "busy",
  "no_answer",
  "cancelled",
];

export interface Msg91CallConfig {
  success: boolean;
  configured: boolean;
  missingEnv?: string[];
  callerId?: string | null;
  helplineNumber?: string | null;
  expireTimeSec?: number;
}

export interface RiderCallTarget {
  taskType: "pickup" | "delivery" | "order" | "general";
  pickupId?: string | null;
  orderId?: string | null;
  orderCode?: string | null;
  customerName?: string;
  customerPhone?: string | null;
  note?: string;
}

export interface RiderCallLog {
  _id?: string;
  callId: string;
  source?: string;
  callMode?: string;
  taskType?: string;
  pickupId?: string | null;
  orderId?: string | null;
  orderCode?: string | null;
  customerName?: string;
  customerPhone: string;
  agentPhone?: string | null;
  callerId?: string | null;
  riderId?: string | null;
  riderName?: string | null;
  status: CallStatus;
  msg91?: {
    uuid?: string | null;
    direction?: string | null;
    rawStatus?: string | null;
    durationSec?: number;
    failureReason?: string | null;
  };
  createdAt?: string;
  updatedAt?: string;
}

export interface ConnectRiderCallPayload extends RiderCallTarget {
  riderId?: string | null;
  riderEmail?: string;
  riderName?: string;
  riderPhone: string;
}

export interface ConnectRiderCallResponse {
  success: boolean;
  message?: string;
  callerId?: string | null;
  helplineNumber?: string | null;
  missingConfig?: boolean;
  missingEnv?: string[];
  call?: RiderCallLog;
}

export const normalizeTenDigitPhone = (raw?: string | null): string => {
  const digits = String(raw || "").replace(/\D/g, "");
  if (digits.length === 10) return digits;
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length > 10) return digits.slice(-10);
  return digits;
};

export const formatCallerIdDisplay = (raw?: string | null): string => {
  const digits = String(raw || "").replace(/\D/g, "");
  if (!digits) return "DryDash MSG91 Number";
  if (digits.length === 12 && digits.startsWith("91")) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  if (digits.length === 10) {
    return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  return `+${digits}`;
};

const getAuthHeaders = async () => {
  const token =
    (await AsyncStorage.getItem("DRYDASH_RIDER_TOKEN")) ||
    (await AsyncStorage.getItem("accessToken"));
  return {
    "Content-Type": "application/json",
    "x-client-type": "mobile",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

export const getMsg91CallConfigApi = async (): Promise<Msg91CallConfig> => {
  const headers = await getAuthHeaders();
  const { data } = await axios.get<Msg91CallConfig>(
    `${API_V1_BASE_URL}/calls/config`,
    { headers, timeout: 10000 }
  );
  return data;
};

export const connectRiderCallApi = async (
  payload: ConnectRiderCallPayload
): Promise<ConnectRiderCallResponse> => {
  const headers = await getAuthHeaders();
  try {
    const { data } = await axios.post<ConnectRiderCallResponse>(
      `${API_V1_BASE_URL}/calls/rider/connect`,
      payload,
      { headers, timeout: 15000 }
    );
    return data;
  } catch (err: any) {
    // Graceful fallback if remote server only has /calls/admin/connect deployed yet
    if (err?.response?.status === 404) {
      const { data } = await axios.post<ConnectRiderCallResponse>(
        `${API_V1_BASE_URL}/calls/admin/connect`,
        {
          taskType: payload.taskType,
          pickupId: payload.pickupId || null,
          orderId: payload.orderId || null,
          orderCode: payload.orderCode || null,
          customerName: payload.customerName || "Customer",
          customerPhone: payload.customerPhone || "",
          agentPhone: payload.riderPhone,
          adminEmail: payload.riderEmail || "",
          adminName: payload.riderName || "Rider",
          note: payload.note || "",
        },
        { headers, timeout: 15000 }
      );
      return data;
    }
    throw err;
  }
};

export const getCallStatusApi = async (
  callId: string
): Promise<{ success: boolean; call: RiderCallLog }> => {
  const headers = await getAuthHeaders();
  const { data } = await axios.get<{ success: boolean; call: RiderCallLog }>(
    `${API_V1_BASE_URL}/calls/${encodeURIComponent(callId)}`,
    { headers, timeout: 10000 }
  );
  return data;
};

export const getTaskCallHistoryApi = async (params: {
  pickupId?: string | null;
  orderId?: string | null;
  orderCode?: string | null;
  customerPhone?: string | null;
  riderId?: string | null;
  limit?: number;
}): Promise<{ success: boolean; calls: RiderCallLog[] }> => {
  const headers = await getAuthHeaders();
  const cleanParams: Record<string, string | number> = {};
  if (params.pickupId) cleanParams.pickupId = params.pickupId;
  if (params.orderId) cleanParams.orderId = params.orderId;
  if (params.orderCode) cleanParams.orderCode = params.orderCode;
  if (params.customerPhone) cleanParams.customerPhone = params.customerPhone;
  if (params.riderId) cleanParams.riderId = params.riderId;
  if (params.limit) cleanParams.limit = params.limit;

  const { data } = await axios.get<{ success: boolean; calls: RiderCallLog[] }>(
    `${API_V1_BASE_URL}/calls/history`,
    { params: cleanParams, headers, timeout: 10000 }
  );
  return data;
};
