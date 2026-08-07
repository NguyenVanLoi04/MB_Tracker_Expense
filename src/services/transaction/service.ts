import {
  ITransactionCreate
} from "@/interfaces/transaction/interface";
import {
  createMockTransaction,
  deleteMockTransaction,
  getMockTransactions,
  getMockTransactionSummary,
  updateMockTransaction,
} from "../../mock/mockStore";

export const getTransactions = async (params?: Record<string, any>) => {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return getMockTransactions(params);
};

export const createTransaction = async (data: ITransactionCreate) => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return createMockTransaction(data);
};

export const updateTransaction = async (id: string, data: ITransactionCreate) => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return updateMockTransaction(id, data);
};

export const deleteTransaction = async (id: string) => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return deleteMockTransaction(id);
};

export const getTransactionSummary = async () => {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return getMockTransactionSummary();
};
