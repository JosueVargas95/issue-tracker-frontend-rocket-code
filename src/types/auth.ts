import type { JwtPayload } from "jwt-decode";

export interface CustomJwtPayload extends JwtPayload {
  token: {
    id: string;
    email: string;
    name: string;
    role: string;
  };
}
