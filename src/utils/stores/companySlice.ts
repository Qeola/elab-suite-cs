import { create } from "zustand";
import { persist } from "zustand/middleware";

type CompanyData = {
  id?: string | number;
  name?: string;
  address?: string;
  phone?: string;
  email?: string;
  [key: string]: unknown;
};

type CompanyState = {
  users: CompanyData;
  setUsers: (users: CompanyData) => void;
  clearUsers: () => void;
};

export const useCompanyStore = create<CompanyState>()(
  persist(
    (set) => ({
      users: {},
      setUsers: (users) => set({ users }),
      clearUsers: () => set({ users: {} }),
    }),
    { name: "company-store" },
  ),
);
