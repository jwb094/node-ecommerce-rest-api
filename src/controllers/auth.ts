import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { AppError } from "../utils/AppError.js";
import {
  loginUser as loginUserService,
  logoutUser as logoutUserService,
  registerUser,
} from "../services/auth.js";
import { JWT_SECRET } from "../config/auth.js";

/** registerNewUserController implementation.
 * @param req - Function input.
 * @param res - Function input.
 * @param next - Function input.
 */
export async function registerNewUserController(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<Response | void> {
  try {
    if (typeof req.body.first_name !== "string") {
      throw new AppError("first name must be a string", 400);
    }

    if (typeof req.body.last_name !== "string") {
      throw new AppError("last name must be a string", 400);
    }

    if (typeof req.body.email !== "string") {
      throw new AppError("email must be a string", 400);
    }

    if (typeof req.body.password !== "string") {
      throw new AppError("password must be a string", 400);
    }

    const first_name = req.body.first_name.trim();

    const last_name = req.body.last_name.trim();

    const email = req.body.email.trim().toLowerCase();

    const password = req.body.password;

    if (!first_name || !last_name || !email) {
      throw new AppError(
        "first name, last name , email cannot be empty",
        400,
      );
    }

    if (!password.trim()) {
      throw new AppError("Password cannot be empty", 400);
    }
    const createdUser = await registerUser(
      first_name,
      last_name,
      email,
      password,
    );

    return res.status(201).json({
      success: true,
      message: "New User has been created",
      data: createdUser,
    });
  } catch (error) {
    return next(error);
  }
}

/**
 * Handles user login requests.
 *
 * @param req - Express request containing the email and password.
 * @param res - Express response used to return the authenticated user.
 * @param next - Express next function used to forward errors.
 * @returns A promise that resolves after the login response is sent or an error is forwarded.
 */
export async function loginUserController(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<Response | void> {
  try {
    if (typeof req.body.email !== "string") {
      throw new AppError("email must be a string", 400);
    }

    if (typeof req.body.password !== "string") {
      throw new AppError("password must be a string", 400);
    }

    const email = req.body.email.trim().toLowerCase();
    const password = req.body.password;

    if (!email || !password.trim()) {
      throw new AppError("Email and password cannot be empty", 400);
    }

    const user = await loginUserService(email, password);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: user,
    });
  } catch (error) {
    return next(error);
  }
}

/** getCurrentUserController implementation.
 * @param req - Function input.
 * @param res - Function input.
 * @param next - Function input.
 */
export async function getCurrentUserController(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<Response | void> {
  if (!req.user) {
    return next(new AppError("Authentication is required", 401));
  }

  return res.status(200).json({
    success: true,
    data: req.user,
  });
}

/** Handles user logout by revoking the bearer token. */
export async function logoutUserController(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<Response | void> {
  try {
    // Extract the JWT from the Authorization header.
    const authorization = req.headers.authorization;
    const token = authorization?.startsWith("Bearer ")
      ? authorization.slice("Bearer ".length)
      : "";

    if (!token) {
      throw new AppError("Authorization token is required", 401);
    }

    // Verify the signature and safely read the expiry claim.
    const verified = jwt.verify(token, JWT_SECRET);
    if (
      typeof verified !== "object" ||
      typeof verified.exp !== "number" ||
      !Number.isFinite(verified.exp)
    ) {
      throw new AppError("Invalid token expiry", 401);
    }

    // JWT expiry is in seconds; JavaScript Date timestamps are milliseconds.
    const expiresAt = new Date(verified.exp * 1000);
    if (Number.isNaN(expiresAt.getTime())) {
      throw new AppError("Invalid token expiry", 401);
    }

    await logoutUserService(token, expiresAt);

    return res.status(200).json({
      success: true,
      message: "Logout successful",
    });
  } catch (error) {
    return next(error);
  }
}
