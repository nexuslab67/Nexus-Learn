import type { ApiErrorBody, QueryParams } from "@/src/types/api";


 const REMOTE_API_URL = "https://nexus-learn-backend-dpl2.onrender.com/api/v1";
const LOCAL_API_URL = "http://localhost:5000/api/v1";
const API_URL = REMOTE_API_URL;
const AUTH_TOKEN_KEY = "nexus_auth_token";

type HttpMethod = "GET" | "POST" | "PATCH" | "PUT" | "DELETE";

interface RequestOptions<TBody = unknown> {
  body?: TBody;
  headers?: HeadersInit;
  query?: QueryParams;
  signal?: AbortSignal;
}

function isBrowser() {
  return typeof window !== "undefined";
}

function getBaseApiUrl() {
  const configuredUrl = process.env.NEXT_PUBLIC_API_URL?.trim();

  if (configuredUrl) {
    return configuredUrl.replace(/\/$/, "");
  }

  if (process.env.NODE_ENV === "development") {
    return API_URL;
  }

  throw new Error("NEXT_PUBLIC_API_URL is not configured.");
}

function getAuthToken() {
  if (!isBrowser()) {
    return null;
  }

  return window.localStorage.getItem(AUTH_TOKEN_KEY);
}

function buildUrl(path: string, query?: QueryParams) {
  const baseUrl = getBaseApiUrl();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(`${baseUrl}${normalizedPath}`);

  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value !== null && value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    });
  }

  return url.toString();
}

function getReadableApiError(body: unknown, fallback: string) {
  if (!body || typeof body !== "object") {
    return fallback;
  }

  const errorBody = body as ApiErrorBody;

  if (errorBody.message) {
    return errorBody.message;
  }

  if (errorBody.error) {
    return errorBody.error;
  }

  if (Array.isArray(errorBody.errors)) {
    const firstError = errorBody.errors.find((error) => error.message);
    if (firstError?.message) {
      return firstError.message;
    }
  }

  return fallback;
}

async function parseResponse(response: Response) {
  const contentType = response.headers.get("content-type") ?? "";

  if (response.status === 204) {
    return null;
  }

  if (contentType.includes("application/json")) {
    return response.json();
  }

  const text = await response.text();
  return text || null;
}

async function request<TResponse, TBody = unknown>(
  method: HttpMethod,
  path: string,
  options: RequestOptions<TBody> = {},
) {
  const token = getAuthToken();
  const headers = new Headers(options.headers);

  headers.set("Accept", "application/json");

  if (options.body !== undefined && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(buildUrl(path, options.query), {
    method,
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    signal: options.signal,
  });

  const parsedBody = await parseResponse(response);

  if (!response.ok) {
    throw new Error(
      getReadableApiError(parsedBody, `Request failed with status ${response.status}.`),
    );
  }

  return parsedBody as TResponse;
}

export const apiClient = {
  get: <TResponse>(path: string, options?: RequestOptions<never>) =>
    request<TResponse>("GET", path, options),
  post: <TResponse, TBody = unknown>(
    path: string,
    body?: TBody,
    options?: Omit<RequestOptions<TBody>, "body">,
  ) => request<TResponse, TBody>("POST", path, { ...options, body }),
  patch: <TResponse, TBody = unknown>(
    path: string,
    body?: TBody,
    options?: Omit<RequestOptions<TBody>, "body">,
  ) => request<TResponse, TBody>("PATCH", path, { ...options, body }),
  put: <TResponse, TBody = unknown>(
    path: string,
    body?: TBody,
    options?: Omit<RequestOptions<TBody>, "body">,
  ) => request<TResponse, TBody>("PUT", path, { ...options, body }),
  delete: <TResponse>(path: string, options?: RequestOptions<never>) =>
    request<TResponse>("DELETE", path, options),
};

export { AUTH_TOKEN_KEY };
