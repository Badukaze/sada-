import { create } from "zustand";
// import { persist } from "zustand/middleware";

export const useCommand = create()(
  (set) => ({
    commandState: "home",
    setCommandState: (string) => set((state) => ({ commandState: string })),
  }),
  { name: "command" }
);
