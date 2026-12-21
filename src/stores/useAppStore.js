import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useAppStore = create(
  persist(
    (set) => ({
      favorites: [],
      patientName: "",
      toast: "",
      toggleFavorite: (id) =>
        set((s) => ({
          favorites: s.favorites.includes(id) ? s.favorites.filter((f) => f !== id) : [...s.favorites, id],
        })),
      setPatientName: (patientName) => set({ patientName }),
      showToast: (toast) => {
        set({ toast });
        setTimeout(() => set({ toast: "" }), 3000);
      },
    }),
    { name: "medical-app", partialize: (s) => ({ favorites: s.favorites, patientName: s.patientName }) }
  )
);
