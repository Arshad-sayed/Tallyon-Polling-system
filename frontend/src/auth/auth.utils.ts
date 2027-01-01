export const loginWithAuthbase = () => {
  window.location.href = `${import.meta.env.VITE_BACKEND_URL}/api/auth/login`;
};
