import { ECurrency, ELanguage } from "../enums/settings";

export type CurrencyType = ECurrency;
export type LanguageType = ELanguage;

export interface ISettings {
  isDarkMode: boolean;
  isNotificationEnabled: boolean;
  currency: CurrencyType;
  language: LanguageType;
}
