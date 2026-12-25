import { apiClient } from "./client";

/**
 * Server-side API helper. Use only from Server Components / route handlers.
 * Never expose JWT signing secrets or DB credentials through this layer.
 */
export async function apiServer<T>(
  url: string,
  init: RequestInit = {},
  token?: string,
): Promise<T> {
  return apiClient<T>(url, { ...init, cache: "no-store" }, token);
}
