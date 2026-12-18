import { createUser, findUserByEmail } from "../models/userModel.js";
import { hashPassword } from "../utils/password.js";
import type { User } from "../types/users.js";
import { AppError } from "../utils/AppError.js";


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