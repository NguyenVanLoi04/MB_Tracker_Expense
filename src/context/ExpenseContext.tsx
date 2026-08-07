import React, { createContext, useContext, useMemo } from "react";
import { useCreateTransaction } from "../hooks/transaction/useCreateTransaction";
import { useDeleteTransaction } from "../hooks/transaction/useDeleteTransaction";
import { useGetListTransaction } from "../hooks/transaction/useGetListTransaction";
import { useGetSummary } from "../hooks/transaction/useGetSummary";
import { useUpdateTransaction } from "../hooks/transaction/useUpdateTransaction";
import { Summary, Transaction } from "../interfaces/transaction/interface";
import { showToast } from "../services/toast";

interface ExpenseContextType {
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, "id">) => Promise<void>;
  deleteTransaction: (id: string) => Promise<void>;
  updateTransaction: (transaction: Transaction) => Promise<void>;
  summary: Summary;
  isLoading: boolean;
  isCreating: boolean;
  isUpdating: boolean;
}

const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

export const ExpenseProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {

  const { data: apiResponse, isLoading, refetch: refetchTransactions } = useGetListTransaction();
  const { data: summaryResponse, refetch: refetchSummary } = useGetSummary();
  console.log('summaryResponse', summaryResponse)

  const handleSuccess = (message: string) => {
    setTimeout(() => {
      showToast.success("Thành công", message);
      refetchTransactions();
      refetchSummary();
    }, 500);
  };

  const handleError = (message: string) => {
    showToast.error("Thất bại", message);
  };

  const createMutation = useCreateTransaction({
    onSuccess: () => handleSuccess("Thêm giao dịch thành công!"),
    onError: () => handleError("Thêm giao dịch thất bại!"),
  });

  const updateMutation = useUpdateTransaction({
    onSuccess: () => handleSuccess("Cập nhật giao dịch thành công!"),
    onError: () => handleError("Cập nhật giao dịch thất bại!"),
  });

  const deleteMutation = useDeleteTransaction({
    onSuccess: () => handleSuccess("Xóa giao dịch thành công!"),
    onError: () => handleError("Xóa giao dịch thất bại!"),
  });

  const transactions: Transaction[] = useMemo(() => {
    const items = apiResponse?.data || [];

    return items.map((apiItem: any) => ({
      id: apiItem.id.toString(),
      amount: apiItem.amount,
      categoryId: apiItem.category?.id || 1,
      note: apiItem.note,
      transactionDate: apiItem.transactionDate,
      type: apiItem.type,
      category: apiItem.category,
    }));
  }, [apiResponse]);

  const addTransaction = async (data: Omit<Transaction, "id">) => {
    await createMutation.mutateAsync({
      amount: data.amount,
      categoryId: data.categoryId,
      note: data.note,
      transactionDate: data.transactionDate,
      type: data.type,
    });
  };

  const deleteTransaction = async (id: string) => {
    await deleteMutation.mutateAsync(id);
  };

  const updateTransaction = async (data: Transaction) => {
    await updateMutation.mutateAsync({
      id: data.id,
      data: {
        amount: data.amount,
        categoryId: data.categoryId,
        note: data.note,
        transactionDate: data.transactionDate,
        type: data.type,
      },
    });
  };

  const summary = useMemo(() => {
    let income = 0;
    let expense = 0;

    const dataArray = summaryResponse?.data || (Array.isArray(summaryResponse) ? summaryResponse : []);
    if (Array.isArray(dataArray)) {
      dataArray.forEach((item: any) => {
        if (item?.type?.toUpperCase() === "INCOME") income += Number(item.totalAmount);
        if (item?.type?.toUpperCase() === "EXPENSE") expense += Number(item.totalAmount);
      });
    }

    return {
      balance: income - expense,
      income,
      expense,
    };
  }, [summaryResponse]);

  // Trả về Provider chứa mọi trạng thái
  return (
    <ExpenseContext.Provider
      value={{
        transactions,
        addTransaction,
        deleteTransaction,
        updateTransaction,
        summary,
        isLoading,
        isCreating: createMutation.isPending,
        isUpdating: updateMutation.isPending,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpense = () => {
  const context = useContext(ExpenseContext);
  if (!context)
    throw new Error("useExpense must be used within ExpenseProvider");
  return context;
};
