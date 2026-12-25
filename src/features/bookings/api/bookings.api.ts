import { endpoints } from "@/lib/api/client";
import { fetchItems } from "@/lib/api/list";

export type Booking = {
  id: string;
  business_id: string;
  advertisement_id: string;
  route_id: string;
  vehicle_id?: string;
  customer_user_id: string;
  status: string;
  plan_type: string;
  price_cents: number;
  currency: string;
  starts_at: string;
  ends_at: string;
  is_demo: boolean;
};

export function fetchBookings(token: string) {
  return fetchItems<Booking>(endpoints.bookings, token);
}
