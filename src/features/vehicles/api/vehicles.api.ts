import { endpoints } from "@/lib/api/client";
import { fetchItems } from "@/lib/api/list";

export type Vehicle = {
  id: string;
  plate_number: string;
  vehicle_type: string;
  status: string;
  driver_id?: string;
  route_id?: string;
  screen_width_cm: number;
  screen_height_cm: number;
  is_demo: boolean;
};

export function fetchVehicles(token: string) {
  return fetchItems<Vehicle>(endpoints.vehicles, token);
}
