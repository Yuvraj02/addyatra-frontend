import { apiClient } from "./client";

type ListResponse<T> = {
  items?: T[] | null;
};

export async function fetchItems<T>(url: string, token: string): Promise<T[]> {
  const data = await apiClient<ListResponse<T>>(url, {}, token);
  return data.items ?? [];
}

export function indexById<T extends { id: string }>(items: T[]) {
  return new Map(items.map((item) => [item.id, item]));
}
