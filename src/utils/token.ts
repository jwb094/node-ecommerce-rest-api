import type { User } from "../types/users.js";
import jwt from "jsonwebtoken";
import { JWT_SECRET, JWT_EXPIRES_IN } from "../config/auth.js";

/**
 * Generates a signed JWT for the given user.
 * @param user - User whose ID and role are included in the token.
 * @returns The signed JWT.
 */
export function generateToken(user: User): string{

  const payload = {
    id: user.id,
    role:user.role
    }

  return jwt.sign(payload, JWT_SECRET,  {
    expiresIn: JWT_EXPIRES_IN as `${number}${"s" | "m" | "h" | "d"}` | "1d",
  });
}
