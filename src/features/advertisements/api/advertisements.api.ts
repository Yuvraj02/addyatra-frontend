import { endpoints } from "@/lib/api/client";
import { fetchItems } from "@/lib/api/list";

export type Advertisement = {
  id: string;
  business_id: string;
  title: string;
  media_url: string;
  media_type: string;
  status: string;
  is_demo: boolean;
};

export function fetchAdvertisements(token: string) {
  return fetchItems<Advertisement>(endpoints.advertisements, token);
}
