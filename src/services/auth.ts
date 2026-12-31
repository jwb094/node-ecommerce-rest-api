import { createUser, findUserByEmail } from "../models/userModel.js";
import { comparePassword, hashPassword } from "../utils/password.js";
import type { User } from "../types/users.js";
import { AppError } from "../utils/AppError.js";
import { generateToken } from "../utils/token.js";
import { revokeToken } from "../models/tokenModel.js";
/** registerUser implementation.
 * @param firstName - Function input.
 * @param lastName - Function input.
 * @param email - Function input.
 * @param password - Function input.
 */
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
  // Receive the email address submitted by the login request.
  email: string,
  // Receive the plain-text password submitted by the login request.
  password: string,
  // Promise to return both the public user profile and generated JWT.
): Promise<{ user: User; token: string }> {
  // Query the database for a user with the submitted email address.
  const user = await findUserByEmail(email);

  // Check whether no matching user account was found.
  if (!user) {
    // Return a generic authentication error to avoid revealing whether the email exists.
    throw new AppError("Invalid email or password.", 401);
  }

  // Compare the submitted password with the user's stored bcrypt password hash.
  const passwordMatches = await comparePassword(password, user.password_hash);

  // Check whether the submitted password did not match the stored hash.
  if (!passwordMatches) {
    // Return the same generic authentication error used for an unknown email.
    throw new AppError("Invalid email or password.", 401);
  }

  // Remove the password hash from the user object before it is sent to the client.
  const {
    // Omit this sensitive field from the public user object.
    password_hash,
    // Collect every remaining public user property into a separate object.
    ...publicUser
  } = user;
  // Generate a signed JWT containing the authenticated user's information.
  const token =  generateToken(user);

  // Return the public user profile together with the JWT.
  return { user: publicUser, token };
}


/**
 * Logs out a user by revoking their JWT.
 *
 * @param token - The JWT to revoke.
 * @param expiresAt - The JWT expiration date.
 */
export async function logoutUser(
  token: string,
  expiresAt: Date,
): Promise<void> {
  await revokeToken(token, expiresAt);
}
