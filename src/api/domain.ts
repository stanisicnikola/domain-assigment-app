import type { Domain } from "../types/domain";

const BACKEND_URL =
  "https://new-employee-assignment-247bc1641cfa.herokuapp.com/api/v1";

const DOMAINS_URL = `${BACKEND_URL}/domains/`;

export const getDomains = async (search?: string): Promise<Domain[]> => {
  const url = search ? `${DOMAINS_URL}?q=${search}` : `${DOMAINS_URL}`;
  const response = await fetch(url);
  return response.json();
};

export const createDomain = async (domain: string): Promise<Domain> => {
  const response = await fetch(DOMAINS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ domain }),
  });

  if (!response.ok) throw new Error("Failed to create domain");

  return response.json();
};

export const deleteDomain = async (id: number): Promise<void> => {
  const response = await fetch(`${DOMAINS_URL}${id}/`, { method: "DELETE" });

  if (!response.ok) throw new Error("Failed to delete domain");
};
