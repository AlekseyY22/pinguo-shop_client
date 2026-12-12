import { create } from 'zustand'

interface IFavoriteState {
  favoriteIds: string[]
  setFavorites: (ids: string[]) => void
  toggleLocalFavorite: (productId: string) => void
  clearFavorites: () => void
}

export const useFavoriteStore = create<IFavoriteState>((set) => ({
  favoriteIds: [],

  setFavorites: (ids) => set({ favoriteIds: ids }),

  toggleLocalFavorite: (productId) =>
    set((state) => {
      const exists = state.favoriteIds.includes(productId)
      return {
        favoriteIds: exists
          ? state.favoriteIds.filter((id) => id !== productId)
          : [...state.favoriteIds, productId],
      }
    }),

  clearFavorites: () => set({ favoriteIds: [] }),
}))
