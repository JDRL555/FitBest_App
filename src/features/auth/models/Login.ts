import { User } from "@features/users/models/User";

export interface LoginDTO {
  email: string;
  password: string;
}

export interface Login {
  user: User,
  access_token: string;
}