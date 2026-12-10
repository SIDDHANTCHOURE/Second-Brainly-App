const apiOrigin = (import.meta.env.VITE_API_URL || "http://localhost:3000").replace(
  /\/+$/,
  "",
);

export const API_V1_URL = `${apiOrigin}/api/v1`;
