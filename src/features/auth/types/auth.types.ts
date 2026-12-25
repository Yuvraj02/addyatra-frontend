export type AuthUser = {
  id: string;
  email: string;
  full_name: string;
  phone?: string;
  role: "CUSTOMER" | "DRIVER" | "OWNER";
};

export type LoginResponse = {
  user_id: string;
  email: string;
  role: string;
  full_name: string;
  access_token: string;
  expires_at: string;
};

export type RegisterResponse = {
  user: AuthUser;
  access_token: string;
  expires_at: string;
};
