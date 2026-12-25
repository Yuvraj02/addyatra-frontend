import { endpoints } from "./endpoints";

export type ApiError = {
  error: string;
};

async function parseJSON<T>(res: Response): Promise<T> {
  const data = (await res.json().catch(() => ({}))) as T | ApiError;
  if (!res.ok) {
    const message =
      typeof data === "object" && data && "error" in data
        ? String((data as ApiError).error)
        : `Request failed (${res.status})`;
    throw new Error(message);
  }
  return data as T;
}

export async function apiClient<T>(
  url: string,
  init: RequestInit = {},
  token?: string,
): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set("Content-Type", "application/json");
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const res = await fetch(url, { ...init, headers });
  return parseJSON<T>(res);
}

export { endpoints };
