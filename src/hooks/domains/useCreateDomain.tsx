import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createDomain } from "../../api/domain";
import type { Domain } from "../../types/domain";
import { DOMAINS_QUERY_KEY } from "./useDomains";

interface UseCreateDomainOptions {
  onSuccess?: (domain: Domain) => void;
  onError?: (error: Error) => void;
}

export function useCreateDomain(options?: UseCreateDomainOptions) {
  const queryClient = useQueryClient();

  return useMutation<Domain, Error, string>({
    mutationFn: createDomain,
    onSuccess: (domain) => {
      queryClient.invalidateQueries({ queryKey: [DOMAINS_QUERY_KEY] });
      options?.onSuccess?.(domain);
    },
    onError: (error) => {
      options?.onError?.(error);
    },
  });
}
