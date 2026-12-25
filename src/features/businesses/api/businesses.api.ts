import { endpoints } from "@/lib/api/client";
import { fetchItems } from "@/lib/api/list";

export type Business = {
  id: string;
  owner_user_id: string;
  name: string;
  phone: string;
  category: string;
  status: string;
  is_demo: boolean;
};

export function fetchBusinesses(token: string) {
  return fetchItems<Business>(endpoints.businesses, token);
}
