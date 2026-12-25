import { endpoints } from "@/lib/api/client";
import { fetchItems } from "@/lib/api/list";

export type Driver = {
  id: string;
  user_id: string;
  license_no: string;
  phone: string;
  status: string;
  is_demo: boolean;
};

export function fetchDrivers(token: string) {
  return fetchItems<Driver>(endpoints.drivers, token);
}
