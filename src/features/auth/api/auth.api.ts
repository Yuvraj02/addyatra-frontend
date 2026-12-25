import { apiClient, endpoints } from "@/lib/api/client";
import type { CustomerRegisterInput, LoginInput } from "../schemas/auth.schema";
import type { LoginResponse, RegisterResponse } from "../types/auth.types";

export function login(input: LoginInput) {
  return apiClient<LoginResponse>(endpoints.auth.login, {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function registerCustomer(input: CustomerRegisterInput) {
  return apiClient<RegisterResponse>(endpoints.auth.registerCustomer, {
    method: "POST",
    body: JSON.stringify(input),
  });
}
