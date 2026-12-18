import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError.js";
import { registerUser } from "../services/auth.js";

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
