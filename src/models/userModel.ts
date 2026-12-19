import { pool } from "../config/db.js";
import type { PoolClient } from "pg";
import type { User, UserWithPassword } from "../types/users.js";
import { AppError } from "../utils/AppError.js";

/**
 * Creates a new user in the database.
 *
 * @param first_name - The user's given name.
 * @param last_name - The user's family name.
 * @param email - The user's email address.
 * @param passwordHash - The user's bcrypt password hash.
 * @returns A promise that resolves to the newly created user.
 */
export async function createUser(
  firstName: string,
  lastName: string,
  email: string,
  passwordHash: string,
): Promise<User> {
    const result = await pool.query<User>(
      `
    INSERT INTO users (
      first_name,
      last_name,
      email,
      password_hash
    )
    VALUES ($1, $2, $3, $4)
    RETURNING id, first_name, last_name, email, role, created_at, updated_at;
  `,
      [firstName, lastName, email, passwordHash],
    );

    const newlyCreatedUser = result.rows[0];

    if (!newlyCreatedUser) {
      throw new AppError("Failed to create user.", 500);
    }

    return newlyCreatedUser;

}

/**
 * Finds a user and their password hash by email address.
 *
 * @param email - The email address to search for.
 * @param client - An optional PostgreSQL client to use for the query.
 * @returns A promise that resolves to the matching user, or undefined if not found.
 */
export async function findUserByEmail(
  email: string,
  client?: PoolClient,
): Promise<UserWithPassword | undefined> {
  const db = client ?? pool;

  const result = await db.query<UserWithPassword>(
    `
          SELECT id, first_name, last_name, email, role,
                 password_hash, created_at, updated_at
          FROM users
          WHERE email = $1;`,
    [email],
  );

  return result.rows[0];
}

/**
 * Finds a user's public profile by ID.
 *
 * @param id - The user's ID.
 * @returns A promise that resolves to the matching user, or undefined if not found.
 */
export async function findUserById(id: string): Promise<User | undefined> {
  const result = await pool.query<User>(
    `
          SELECT id, first_name, last_name, email, role, created_at, updated_at
          FROM users
          WHERE id = $1;`,
    [id],
  );

  return result.rows[0];
}
