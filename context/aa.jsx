import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useDashboardType = create()(
  persist(
    (set) => ({
      commandState: "home",
      setCommandState: (string) => set((state) => ({ commandState: string })),
    }),
    { name: "qq" }
  )
);
