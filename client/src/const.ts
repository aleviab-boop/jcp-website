export { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";

// Admin sign-in page (email + password), returning to the current page after.
export const getLoginUrl = () => {
  if (typeof window === "undefined") return "/login";
  const next = window.location.pathname + window.location.search;
  return `/login?next=${encodeURIComponent(next)}`;
};
