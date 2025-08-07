import { AxiosError } from 'axios';
import { NextApiResponse } from 'next';

type ErrorResponseData = {
  message?: string | string[];
  error?: string;
};

export function handleBackendError(
  error: unknown,
  res: NextApiResponse,
  fallbackMessage = 'Internal server error'
) {
  console.error('Error caught:', error);

  if (isAxiosError(error)) {
    const axiosError = error as AxiosError;

    const status = axiosError.response?.status || 500;
    const data = axiosError.response?.data as ErrorResponseData;

    // Extract message(s)
    let message: string | string[];

    if (Array.isArray(data?.message)) {
      message = data.message; // NestJS validation error array
    } else if (typeof data?.message === 'string') {
      message = data.message;
    } else {
      message = data?.error || axiosError.message || fallbackMessage;
    }

    return res.status(status).json({
      success: false,
      message,
    });
  }

  // Non-Axios error fallback
  return res.status(500).json({
    success: false,
    message: (error as Error)?.message || fallbackMessage,
  });
}

function isAxiosError(error: unknown): error is AxiosError {
  return (error as AxiosError)?.isAxiosError === true;
}
