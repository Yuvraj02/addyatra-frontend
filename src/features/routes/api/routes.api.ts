import { endpoints } from "@/lib/api/client";
import { fetchItems } from "@/lib/api/list";

export type Route = {
  id: string;
  name: string;
  description: string;
  start_location: string;
  end_location: string;
  estimated_duration_minutes: number;
  distance_km: number;
  status: string;
  is_demo: boolean;
};

export function fetchRoutes(token: string) {
  return fetchItems<Route>(endpoints.routes, token);
}
