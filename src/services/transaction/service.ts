import {
  ITransaction,
  ITransactionCreate,
} from "@/interfaces/transaction/interface";
import {
  API_TRANSACTIONS,
  API_TRANSACTION_SUMMARY,
} from "../../constants/apis";
import {
  INestResponse,
  INestResponseWithPagination,
} from "../../interfaces/interface.common";
import { Summary } from "../../interfaces/transaction/interface";
import axiosInstance from "../axios";

export const getTransactions = (params?: Record<string, any>) => {
  return axiosInstance.get<
    unknown,
    INestResponseWithPagination<ITransaction[]>
  >(API_TRANSACTIONS, { params });
};

export const createTransaction = (data: ITransactionCreate) => {
  return axiosInstance.post(API_TRANSACTIONS, data);
};

export const updateTransaction = (id: string, data: ITransactionCreate) => {
  return axiosInstance.put(`${API_TRANSACTIONS}/${id}`, data);
};

export const deleteTransaction = (id: string) => {
  return axiosInstance.delete(`${API_TRANSACTIONS}/${id}`);
};

export const getTransactionSummary = () => {
  return axiosInstance.get<unknown, INestResponse<Summary>>(
    API_TRANSACTION_SUMMARY,
  );
};
