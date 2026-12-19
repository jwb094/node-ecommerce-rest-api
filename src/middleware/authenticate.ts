import type { Request, Response, NextFunction } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { JWT_SECRET } from "../config/auth.js";
import { AppError } from "../utils/AppError.js";
import { isTokenRevoked } from "../models/tokenModel.js";

/**
 * Authenticates a request using a Bearer JWT from the Authorization header.
 *
 * @param req - Express request containing the Authorization header.
 * @param _res - Express response (unused).
 * @param next - Express next function used to continue or report an error.
 */
export async function authenticateToken(
  req: Request,
  _res: Response,
  next: NextFunction,
): Promise<void> {
  // Read and validate the Authorization header.
  const authHeaders = req.headers.authorization;

  if (!authHeaders) {
    return next(new AppError("Authorization token is required", 401));
  }

  const parts = authHeaders.split(" ");

  if (parts.length !== 2 || parts[0] !== "Bearer" || !parts[1]) {
    return next(new AppError("Invalid authorization header", 401));
  }

  const token = parts[1];

  // Verify the token signature and expiration; invalid tokens are unauthorized.
  let decoded: string | JwtPayload;
  try {
    decoded = jwt.verify(token, JWT_SECRET);
  } catch {
    return next(new AppError("Invalid token", 401));
  }

  // Require a JWT payload object before checking its claims.
  if (typeof decoded !== "object" || decoded === null) {
    return next(new AppError("Invalid token", 401));
  }

  // The token must contain a non-empty string ID.
  if (
    !Object.hasOwn(decoded, "id") ||
    typeof decoded.id !== "string" ||
    decoded.id.trim() === ""
  ) {
    return next(new AppError("Invalid token details", 401));
  }

  // The token role must identify a supported user type.
  if (
    !decoded.role ||
    (decoded.role !== "customer" && decoded.role !== "admin")
  ) {
    return next(new AppError("Invalid token details", 401));
  }

  // Forward revocation lookup failures to Express error handling.
  let revoked: boolean;
  try {
    revoked = await isTokenRevoked(token);
  } catch (error) {
    return next(error);
  }

  if (revoked) {
    return next(new AppError("Invalid token", 401));
  }

  // Make the validated identity available to downstream handlers.
  req.user = {
    id: decoded.id,
    role: decoded.role,
  };

  return next();
}
