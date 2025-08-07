import { APIResponse } from "@/types/APIResponse";
import { AxiosError } from "axios";
import { showError } from "./toast";

export const handleClientError = <T>(
  error: unknown,
  defaultMessage: string
): string | undefined => {
  if (error instanceof AxiosError) {
    const axiosError = error as AxiosError<APIResponse<T>>;
    showError(axiosError.response?.data.message || defaultMessage);
    return axiosError.response?.data.message || defaultMessage;
  }
  showError(defaultMessage);
};
