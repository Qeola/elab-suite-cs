import { create } from "zustand";

export type RootState = {
  company: { company: Record<string, unknown> };
};
export type AppDispatch = unknown;

export const useStore = create<RootState>((set) => ({
  company: { company: {} },
}));
