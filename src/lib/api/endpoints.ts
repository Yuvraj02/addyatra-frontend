export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080";

export const endpoints = {
  health: `${API_BASE_URL}/healthz`,
  auth: {
    login: `${API_BASE_URL}/v1/auth/login`,
    registerCustomer: `${API_BASE_URL}/v1/auth/register/customer`,
    registerDriver: `${API_BASE_URL}/v1/auth/register/driver`,
  },
  users: {
    me: `${API_BASE_URL}/v1/users/me`,
    list: `${API_BASE_URL}/v1/users`,
  },
  businesses: `${API_BASE_URL}/v1/businesses`,
  vehicles: `${API_BASE_URL}/v1/vehicles`,
  drivers: `${API_BASE_URL}/v1/drivers`,
  routes: `${API_BASE_URL}/v1/routes`,
  advertisements: `${API_BASE_URL}/v1/advertisements`,
  bookings: `${API_BASE_URL}/v1/bookings`,
  payments: `${API_BASE_URL}/v1/payments`,
  analytics: {
    ownerSummary: `${API_BASE_URL}/v1/analytics/owner/summary`,
    customerSummary: `${API_BASE_URL}/v1/analytics/customer/summary`,
  },
} as const;
