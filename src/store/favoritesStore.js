import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useFavoritesStore = create(
  persist(
    (set) => ({
      favorites: [],

      toggleFavorite: (movie) =>
        set((state) => {
          const exists = state.favorites.some((m) => m.id === movie.id);

          if (exists) {
            return {
              favorites: state.favorites.filter((m) => m.id !== movie.id),
            };
          }

          const { id, title, poster_path, vote_average, release_date } = movie;
          return {
            favorites: [
              ...state.favorites,
              { id, title, poster_path, vote_average, release_date },
            ],
          };
        }),
    }),
    { name: "favorites-storage" },
  ),
);