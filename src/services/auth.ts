import { createUser, findUserByEmail } from "../models/userModel.js";
import { comparePassword, hashPassword } from "../utils/password.js";
import type { User } from "../types/users.js";
import { AppError } from "../utils/AppError.js";
import { generateToken } from "../utils/token.js";

export async function registerUser(
  firstName: string,
  lastName: string,
  email: string,
  password: string,
): Promise<User>{
  const duplicatedEmail = await findUserByEmail(email);

  if (duplicatedEmail) {
    throw new AppError("An account with this email already exists.", 409);
  }

  const passwordHash = await hashPassword(password,12);
  const newUser = await createUser(
    firstName,
    lastName,
    email,
    passwordHash,
  );

  return newUser;
}

/**
 * Authenticates a user by email and password.
 *
 * @param email - The email address used to find the user.
 * @param password - The plain-text password to verify.
 * @returns A promise that resolves to the authenticated public user and JWT.
 */
export async function loginUser(
  email: string,
  password: string,
): Promise<{ user: User; token: string }> {
  const user = await findUserByEmail(email);

  if (!user) {
    throw new AppError("Invalid email or password.", 401);
  }

  const passwordMatches = await comparePassword(password, user.password_hash);

  if (!passwordMatches) {
    throw new AppError("Invalid email or password.", 401);
  }

  const { 
    password_hash, 
    ...publicUser } = user;
  const token =  generateToken(user);

  return { user: publicUser, token };
}