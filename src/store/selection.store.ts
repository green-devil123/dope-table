import { create } from "zustand";

interface Store {
  selectedIds: Set<string>;
  toggle: (id: string) => void;
  clear: () => void;
}

export const useSelection = create<Store>((set) => ({
  selectedIds: new Set(),
  toggle: (id) =>
    set((state) => {
      const next = new Set(state.selectedIds);
      next.has(id) ? next.delete(id) : next.add(id);
      return { selectedIds: next };
    }),
  clear: () => set({ selectedIds: new Set() }),
}));
