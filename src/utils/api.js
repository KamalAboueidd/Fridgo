export const getApiUrl = () => {
  const override = window.__FRIDGO_API_URL__ || localStorage.getItem("backendUrl") || "";
  return override.replace(/\/$/, "");
};
