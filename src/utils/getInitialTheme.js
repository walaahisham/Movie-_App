// export const getInitialTheme = (theme) => {
//     const saved = localStorage.getItem("theme")
//     if (saved === "dark" || saved === "light") return saved

//     const initialTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
//         ? "dark"
//         : "light"

//     document.documentElement.classList.toggle("dark", initialTheme === "dark")
//     return initialTheme
// }
export const getInitialTheme = () => {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};