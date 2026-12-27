import axios from "axios";

import type {
  ApiErrorResponse,
} from "@/features/auth/types/auth.types";

export function getApiErrorMessage(
  error: unknown,
): string {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    if (error.code === "ECONNABORTED") {
      return "The request timed out. Please try again.";
    }

    if (!error.response) {
      return "Unable to connect to the server. Please try again.";
    }

    return (
      error.response.data?.message ||
      "Something went wrong. Please try again."
    );
  }

  return "An unexpected error occurred.";
}