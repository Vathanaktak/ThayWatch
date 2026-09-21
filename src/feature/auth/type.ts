const car ={
    brand: "Toyota",
    model: "Camry",
    year: 2020
}

import { RegisterFormValues } from "./schema";

export type { RegisterFormValues };

export interface AuthResponse {
  success: boolean;
  message?: string;
  user?: {
    id: string;
    username: string;
    email: string;
  };
}