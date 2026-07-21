export const getApiUrl = () => {
  return (window.__FRIDGO_API_URL__ || localStorage.getItem("backendUrl") || "https://attribute-quiver-hubcap.ngrok-free.dev").replace(/\/$/, "");
};
