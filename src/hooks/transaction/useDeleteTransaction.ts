import { QUERY_KEYS } from "@/constants/queryKeys";
import { ICallback } from "@/interfaces/interface.common";
import { deleteTransaction } from "@/services/transaction/service";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useDeleteTransaction = (callback?: ICallback) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteTransaction(id),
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
