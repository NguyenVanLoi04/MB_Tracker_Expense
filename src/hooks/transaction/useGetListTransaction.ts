import { QUERY_KEYS } from "@/constants/queryKeys";
import { getTransactions } from "@/services/transaction/service";
import { useQuery } from "@tanstack/react-query";

export const useGetListTransaction = (params?: { page: number; limit: number }) => {
  return useQuery({
    queryKey: [QUERY_KEYS.TRANSACTIONS, params],
    queryFn: () => getTransactions(params).then((response) => (response as any).data || response),
  });
};
