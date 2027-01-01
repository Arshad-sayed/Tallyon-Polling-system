import axios from "axios";

import {
  getApiErrorMessage,
  NotifiedApiError,
  RATE_LIMIT_FALLBACK_MESSAGE,
} from "@/lib/api-error";
import { notifyError } from "@/lib/notifications";

export const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error) && error.response?.status === 429) {
      const message = getApiErrorMessage(error, RATE_LIMIT_FALLBACK_MESSAGE);

      notifyError(message);

      return Promise.reject(new NotifiedApiError(message, 429));
    }

    return Promise.reject(error);
  },
);
