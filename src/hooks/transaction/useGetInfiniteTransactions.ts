import { QUERY_KEYS } from "@/constants/queryKeys";
import { getTransactions } from "@/services/transaction/service";
import { useInfiniteQuery } from "@tanstack/react-query";

export const useGetInfiniteTransactions = (params?: { limit?: number; search?: string; type?: string }) => {
  return useInfiniteQuery({
    queryKey: [QUERY_KEYS.TRANSACTIONS, "infinite", params],
    queryFn: ({ pageParam = 1 }) => {
      const queryParams: Record<string, any> = { 
        page: pageParam, 
        limit: params?.limit || 15 
      };
      
      // We pass search and type just in case backend supports it
      if (params?.search) queryParams.search = params.search;
      if (params?.type && params.type !== "all") queryParams.type = params.type;
      
      return getTransactions(queryParams).then((res: any) => res.data || res);
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (lastPage && lastPage.pagination) {
        const { page, totalPages } = lastPage.pagination;
        if (page < totalPages) {
          return page + 1;
        }
      }
      return undefined;
    },
  });
};
