export const RATE_LIMIT_FALLBACK_MESSAGE =
  "Too many requests. Please try again later.";

export function getApiErrorMessage(error: unknown, fallback: string) {
  if (error && typeof error === "object") {
    const response =
      "response" in error
        ? (error as { response?: unknown }).response
        : undefined;

    if (response && typeof response === "object" && "data" in response) {
      const data = (response as { data?: unknown }).data;

      if (typeof data === "string" && data.trim()) {
        return data.trim();
      }

      if (data && typeof data === "object" && "message" in data) {
        const message = (data as { message?: unknown }).message;

        if (typeof message === "string" && message.trim()) {
          return message.trim();
        }
      }
    }
  }

  return fallback;
}

export class NotifiedApiError extends Error {
  readonly notified = true;
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "NotifiedApiError";
    this.status = status;
  }
}

export function isNotifiedApiError(error: unknown): error is NotifiedApiError {
  return error instanceof NotifiedApiError;
}
