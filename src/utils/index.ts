import { format } from "date-fns";
import { vi } from "date-fns/locale";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { ECurrency } from "../enums/settings";

export let currentCurrency: ECurrency = ECurrency.VND;

AsyncStorage.getItem("@app_settings_currency").then((val) => {
  if (val === ECurrency.USD || val === ECurrency.VND) {
    currentCurrency = val as ECurrency;
  }
});

export const setGlobalCurrency = (currency: ECurrency) => {
  currentCurrency = currency;
};

const EXCHANGE_RATE = 25000;

export const formatCurrency = (amount: number): string => {
  if (currentCurrency === ECurrency.USD) {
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

export const formatDate = (
  date: string | Date,
  pattern: string = "dd/MM/yyyy",
): string => {
  return format(new Date(date), pattern, { locale: vi });
};

export const formatFullDateTime = (date: string | Date): string => {
  return format(new Date(date), "HH:mm - dd/MM/yyyy", { locale: vi });
};
