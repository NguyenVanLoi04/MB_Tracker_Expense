import { QUERY_KEYS } from "@/constants/queryKeys";
import { ICallback } from "@/interfaces/interface.common";
import { updateTransaction } from "@/services/transaction/service";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ITransactionCreate } from "@/interfaces/transaction/interface";

export const useUpdateTransaction = (callback?: ICallback) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: ITransactionCreate }) => 
      updateTransaction(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.TRANSACTIONS],
      });

      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.SUMMARY],
      });
      if (callback?.onSuccess) {
        callback.onSuccess();
      }
    },
    onError: () => {
      if (callback?.onError) {
        callback.onError();
      }
    },
  });
};
