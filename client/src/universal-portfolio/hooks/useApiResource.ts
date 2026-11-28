import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import type { ApiErrorResponse } from "../../api-types";

export type ApiResourceState<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "fallback"; data: T; message: string }
  | { status: "error"; message: string };

function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    return error.response?.data?.msg ?? "The portfolio service is unavailable.";
  }
  if (error instanceof Error && error.message) return error.message;
  return "The portfolio service is unavailable.";
}

export function useApiResource<T>(load: () => Promise<T>, fallback?: T) {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<ApiResourceState<T>>({ status: "loading" });

  useEffect(() => {
    let active = true;
    load()
      .then((data) => {
        if (active) setState({ status: "success", data });
      })
      .catch((error: unknown) => {
        if (!active) return;
        if (fallback !== undefined) {
          setState({ status: "fallback", data: fallback, message: getErrorMessage(error) });
          return;
        }
        setState({ status: "error", message: getErrorMessage(error) });
      });

    return () => {
      active = false;
    };
  }, [attempt, fallback, load]);

  const retry = useCallback(() => {
    setState({ status: "loading" });
    setAttempt((current) => current + 1);
  }, []);

  return { state, retry };
}
