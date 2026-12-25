import { fetchAdvertisements } from "@/features/advertisements/api/advertisements.api";
import { fetchBookings } from "@/features/bookings/api/bookings.api";
import { fetchBusinesses } from "@/features/businesses/api/businesses.api";
import { fetchDrivers } from "@/features/drivers/api/drivers.api";
import { fetchRoutes } from "@/features/routes/api/routes.api";
import { fetchUsers } from "@/features/users/api/users.api";
import { fetchVehicles } from "@/features/vehicles/api/vehicles.api";
import { indexById } from "@/lib/api/list";

export async function loadOwnerVehicles(token: string) {
  const [vehicles, drivers, routes, users] = await Promise.all([
    fetchVehicles(token),
    fetchDrivers(token),
    fetchRoutes(token),
    fetchUsers(token),
  ]);
  return {
    vehicles,
    driversById: indexById(drivers),
    routesById: indexById(routes),
    usersById: indexById(users),
  };
}

export async function loadOwnerDrivers(token: string) {
  const [drivers, users, vehicles] = await Promise.all([
    fetchDrivers(token),
    fetchUsers(token),
    fetchVehicles(token),
  ]);
  return {
    drivers,
    usersById: indexById(users),
    vehicles,
  };
}

export async function loadOwnerBookings(token: string) {
  const [bookings, businesses, advertisements, routes, vehicles, users] =
    await Promise.all([
      fetchBookings(token),
      fetchBusinesses(token),
      fetchAdvertisements(token),
      fetchRoutes(token),
      fetchVehicles(token),
      fetchUsers(token),
    ]);
  return {
    bookings,
    businessesById: indexById(businesses),
    advertisementsById: indexById(advertisements),
    routesById: indexById(routes),
    vehiclesById: indexById(vehicles),
    usersById: indexById(users),
  };
}

export async function loadOwnerBusinesses(token: string) {
  const [businesses, users] = await Promise.all([
    fetchBusinesses(token),
    fetchUsers(token),
  ]);
  return { businesses, usersById: indexById(users) };
}

export async function loadOwnerAdvertisements(token: string) {
  const [advertisements, businesses] = await Promise.all([
    fetchAdvertisements(token),
    fetchBusinesses(token),
  ]);
  return { advertisements, businessesById: indexById(businesses) };
}
