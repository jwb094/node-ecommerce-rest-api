import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError.js";
import { loginUser as loginUserService, registerUser } from "../services/auth.js";

export async function registerNewUser(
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
export async function loginUser(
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

export async function getCurrentUser(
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