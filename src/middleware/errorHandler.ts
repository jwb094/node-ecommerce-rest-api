import type { ErrorRequestHandler } from "express";
import { AppError } from "../utils/AppError.js";
export const errorHandler: ErrorRequestHandler = (
  err: unknown,
  _req,
  res,
  _next,
) => {
  // Log the error for server-side debugging.
  console.error("Error handler:", err);
  // 1. Handle expected application errors.
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      status: err.statusCode,
      message: err.message,
    });
  }
  // 2.Handle malformed JSON errors.
  // Checks that the value is an object.
  // Excludes null (JavaScript considers null an object).
  // Checks that the object contains a type property.
  if (
    typeof err === "object" &&
    err !== null &&
    "type" in err &&
    err.type === "entity.parse.failed"
  ) {
    return res.status(400).json({
      success: false,
      status: 400,
      message: "Invalid JSON request body",
    });
  }

    // Handle PostgreSQL unique constraint violations.
  if (
    typeof err === "object" &&
    err !== null &&
    "code" in err &&
    err.code === "23505"
  ) {
    return res.status(409).json({
      success: false,
      status: 409,
      message: "A category with this name or slug already exists.",
    });
  }

  // Handle PostgreSQL foreign-key constraint violations.
// Handle PostgreSQL foreign-key constraint violations.
if (
  typeof err === "object" &&
  err !== null &&
  "code" in err &&
  err.code === "23503"
) {
  return res.status(409).json({
    success: false,
    status: 409,
    message:
      "This record cannot be deleted because it is referenced by other records.",
  });
}

  // 3. Handle unexpected errors.
  if (process.env.NODE_ENV === "development") {
    return res.status(500).json({
      success: false,
      status: 500,
      message: err instanceof Error ? err.message : "Unknown error",
    });
  }


  // Production: return a generic error response.
  return res.status(500).json({
    success: false,
    status: 500,
    message: "Internal Server Error",
  });
};
