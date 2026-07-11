export type ApiStatus = "success" | "fail" | "error";

export interface ApiResponse<TData = unknown> {
  status?: ApiStatus;
  message?: string;
  token?: string;
  data?: TData;
}

export interface ApiErrorBody {
  status?: ApiStatus;
  message?: string;
  error?: string;
  errors?: Array<{ message?: string }> | Record<string, string[] | string>;
}

export type QueryParams = Record<
  string,
  string | number | boolean | null | undefined
>;
