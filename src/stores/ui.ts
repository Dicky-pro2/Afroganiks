import { create } from "zustand";

type UIState = {
  searchOpen: boolean;
  menuOpen: boolean;
  filtersOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  toggleMenu: () => void;
  closeMenu: () => void;
  openFilters: () => void;
  closeFilters: () => void;
};

export const useUIStore = create<UIState>((set) => ({
  searchOpen: false,
  menuOpen: false,
  filtersOpen: false,
  openSearch: () => set({ searchOpen: true }),
  closeSearch: () => set({ searchOpen: false }),
  toggleMenu: () => set((state) => ({ menuOpen: !state.menuOpen })),
  closeMenu: () => set({ menuOpen: false }),
  openFilters: () => set({ filtersOpen: true }),
  closeFilters: () => set({ filtersOpen: false }),
}));
