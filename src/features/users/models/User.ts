import { Timestamps } from "@/src/core/api/models/Api";

export interface User extends Timestamps {
  id: number;
  name: string;
  username: string;
  email: string;
  email_verified_at: string | null;
  birth_date: string;
  gender: 'M' | 'F';
  weight_kg: number;
  height_m: number;
}