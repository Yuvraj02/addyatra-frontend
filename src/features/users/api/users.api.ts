import { apiClient, endpoints } from "@/lib/api/client";
import { fetchItems } from "@/lib/api/list";

export type User = {
  id: string;
  email: string;
  full_name: string;
  phone: string;
  role: string;
  status: string;
  is_demo: boolean;
};

export function fetchCurrentUser(token: string) {
  return apiClient<User>(endpoints.users.me, {}, token);
}

export function fetchUsers(token: string) {
  return fetchItems<User>(endpoints.users.list, token);
}
