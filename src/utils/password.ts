import bcrypt from "bcrypt";
const SALT_ROUNDS = 12;
/**
 * Hashes a plain-text password using bcrypt.
 *
 * @param password - The plain-text password to hash.
 * @param saltRounds - The cost factor used to generate the bcrypt salt.
 * @returns A promise that resolves to the bcrypt password hash.
 */
export async function hashPassword(
  password: string,
  saltRounds: number,
): Promise<string> {
  return await bcrypt.hash(password, SALT_ROUNDS);
}

/**
 * Compares a plain-text password with a bcrypt password hash.
 *
 * @param password - The plain-text password to compare.
 * @param hash - The bcrypt password hash to compare against.
 * @returns A promise that resolves to whether the password matches the hash.
 */
export async function comparePassword(
  password: string,
  hash: string,
): Promise<boolean> {
  return await bcrypt.compare(password, hash);
}

