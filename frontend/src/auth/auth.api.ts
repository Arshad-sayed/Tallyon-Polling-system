import { api } from "@/lib/api";

export const getMe = async () => {
  const response = await api.get("/api/auth/me");
  return response.data;
};

export const logout = async () => {
  const response = await api.post("/api/auth/logout");
  return response.data;
};
