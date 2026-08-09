import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useQueryClient } from "@tanstack/react-query";
import { Share } from "react-native";
import { getMockTransactions } from "../mock/mockStore";
import { setGlobalCurrency } from "../utils";
import { ECurrency, ELanguage } from "../enums/settings";
import { CurrencyType, LanguageType } from "../interfaces/settings.interface";
import { SETTINGS_STORAGE_KEYS, EXCHANGE_RATE, TRANSLATIONS } from "../constants/settings";

interface SettingsContextType {
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => Promise<void>;
  isNotificationEnabled: boolean;
  setIsNotificationEnabled: (val: boolean) => Promise<void>;
  currency: CurrencyType;
  setCurrency: (val: CurrencyType) => Promise<void>;
  language: LanguageType;
  setLanguage: (val: LanguageType) => Promise<void>;
  formatCurrency: (amount: number) => string;
  t: (key: string) => string;
  exportTransactionsToCSV: () => Promise<void>;
  clearAppCache: () => Promise<void>;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isDarkMode, setIsDarkModeState] = useState(false);
  const [isNotificationEnabled, setIsNotificationEnabledState] = useState(true);
  const [currency, setCurrencyState] = useState<CurrencyType>(ECurrency.VND);
  const [language, setLanguageState] = useState<LanguageType>(ELanguage.VIETNAMESE);
  const [isReady, setIsReady] = useState(false);
  const queryClient = useQueryClient();

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const storedDarkMode = await AsyncStorage.getItem(SETTINGS_STORAGE_KEYS.DARK_MODE);
        const storedNotifications = await AsyncStorage.getItem(SETTINGS_STORAGE_KEYS.NOTIFICATIONS);
        const storedCurrency = await AsyncStorage.getItem(SETTINGS_STORAGE_KEYS.CURRENCY);
        const storedLanguage = await AsyncStorage.getItem(SETTINGS_STORAGE_KEYS.LANGUAGE);

        if (storedDarkMode !== null) setIsDarkModeState(storedDarkMode === "true");
        if (storedNotifications !== null) setIsNotificationEnabledState(storedNotifications === "true");
        if (storedCurrency !== null) {
          setCurrencyState(storedCurrency as CurrencyType);
          setGlobalCurrency(storedCurrency as CurrencyType);
        }
        if (storedLanguage !== null) setLanguageState(storedLanguage as LanguageType);
      } catch (e) {
        console.error("Failed to load settings", e);
      } finally {
        setIsReady(true);
      }
    };
    loadSettings();
  }, []);

  if (!isReady) {
    return null;
  }

  const setIsDarkMode = async (val: boolean) => {
    setIsDarkModeState(val);
    await AsyncStorage.setItem(SETTINGS_STORAGE_KEYS.DARK_MODE, val ? "true" : "false");
  };

  const setIsNotificationEnabled = async (val: boolean) => {
    setIsNotificationEnabledState(val);
    await AsyncStorage.setItem(SETTINGS_STORAGE_KEYS.NOTIFICATIONS, val ? "true" : "false");
  };

  const setCurrency = async (val: CurrencyType) => {
    setCurrencyState(val);
    setGlobalCurrency(val);
    await AsyncStorage.setItem(SETTINGS_STORAGE_KEYS.CURRENCY, val);
  };

  const setLanguage = async (val: LanguageType) => {
    setLanguageState(val);
    await AsyncStorage.setItem(SETTINGS_STORAGE_KEYS.LANGUAGE, val);
  };

  const formatCurrency = (amount: number): string => {
    if (currency === ECurrency.USD) {
      const converted = amount / EXCHANGE_RATE;
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(converted);
    }
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount);
  };

  const t = (key: string): string => {
    const dict = TRANSLATIONS[language] || TRANSLATIONS[ELanguage.VIETNAMESE];
    return dict[key] || key;
  };

  const exportTransactionsToCSV = async () => {
    try {
      const { data: list } = await getMockTransactions({ limit: 10000 });
      if (!list || list.length === 0) {
        alert("Không có giao dịch nào để xuất!");
        return;
      }

      let csvContent = "\uFEFF"; // Add BOM for UTF-8 Excel support
      csvContent += "ID,Số tiền,Loại,Danh mục,Ghi chú,Ngày giao dịch\n";

      list.forEach((t: any) => {
        const amountStr = currency === ECurrency.USD ? `${(t.amount / EXCHANGE_RATE).toFixed(2)} USD` : `${t.amount} VND`;
        const dateStr = new Date(t.transactionDate).toLocaleDateString("vi-VN");
        const row = [
          t.id,
          `"${amountStr}"`,
          t.type === "INCOME" ? "Thu nhập" : "Chi tiêu",
          `"${t.category?.name || ""}"`,
          `"${(t.note || "").replace(/"/g, '""')}"`,
          `"${dateStr}"`,
        ].join(",");
        csvContent += row + "\n";
      });

      await Share.share({
        title: "Xuất dữ liệu giao dịch",
        message: csvContent,
      });
    } catch (e) {
      console.error("Export failed", e);
    }
  };

  const clearAppCache = async () => {
    queryClient.clear();
    await new Promise((resolve) => setTimeout(resolve, 500));
  };

  return (
    <SettingsContext.Provider
      value={{
        isDarkMode,
        setIsDarkMode,
        isNotificationEnabled,
        setIsNotificationEnabled,
        currency,
        setCurrency,
        language,
        setLanguage,
        formatCurrency,
        t,
        exportTransactionsToCSV,
        clearAppCache,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error("useSettings must be used within SettingsProvider");
  }
  return context;
};
