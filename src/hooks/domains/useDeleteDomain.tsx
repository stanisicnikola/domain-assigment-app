import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteDomain } from "../../api/domain";
import { DOMAINS_QUERY_KEY } from "./useDomains";

interface UseDeleteDomainOptions {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}

export function useDeleteDomain(options?: UseDeleteDomainOptions) {
  const queryClient = useQueryClient();

  return useMutation<void, Error, number>({
    mutationFn: deleteDomain,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [DOMAINS_QUERY_KEY] });
      options?.onSuccess?.();
    },
    onError: (error) => {
      options?.onError?.(error);
    },
  });
}
