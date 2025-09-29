import { create } from "zustand";

interface AuthStore {
  isAuthenticated: boolean;
  setIsAuthincated: (value: boolean) => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  isAuthenticated: true,
  setIsAuthincated: (value) => set({ isAuthenticated: value }),
}));
