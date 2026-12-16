import { useLanguage } from "../context/LanguageContext";
import { translations } from "../constants/locales/locales_Services";

export function useTranslation() {
  const { language } = useLanguage();

  const t = translations[language];

  return { t, language };
}