export const API_URL = import.meta.env.VITE_API_URL;
export const IMG_URL = "https://image.tmdb.org/t/p";

export const options = {
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
    accept: "application/json",
  },
};