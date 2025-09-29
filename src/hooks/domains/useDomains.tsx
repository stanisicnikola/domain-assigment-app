import { useQuery } from "@tanstack/react-query";
import { getDomains } from "../../api/domain";
import type { Domain } from "../../types/domain";

export const DOMAINS_QUERY_KEY = "domains";

interface UseDomainsOptions {
  search?: string;
}

export function useDomains({ search = "" }: UseDomainsOptions = {}) {
  return useQuery<Domain[], Error>({
    queryKey: [DOMAINS_QUERY_KEY, search],
    queryFn: () => getDomains(search),
  });
}
