import { createHash } from "node:crypto";
import { pool } from "../config/db.js";

/**
 * Creates a SHA-256 hash of a token for safe storage.
 *
 * @param token - The token to hash.
 * @returns The token's hexadecimal SHA-256 hash.
 */
export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

/**
 * Records a token as revoked until its expiration time.
 *
 * @param token - The token to revoke.
 * @param expiresAt - When the token expires.
 */
export async function revokeToken(
  token: string,
  expiresAt: Date,
): Promise<void> {
  const tokenHash = hashToken(token);

  await pool.query(
    `INSERT INTO revoked_tokens (token_hash, expires_at)
     VALUES ($1, $2)`,
    [tokenHash, expiresAt],
  );
}

/**
 * Checks whether a token has been recorded as revoked.
 *
 * @param token - The token to check.
 * @returns A promise that resolves to true if the token is revoked.
 */
export async function isTokenRevoked(token: string): Promise<boolean> {
  const tokenHash = hashToken(token);

  const result = await pool.query(
    `SELECT 1
     FROM revoked_tokens
     WHERE token_hash = $1`,
    [tokenHash],
  );

  return result.rowCount !== null && result.rowCount > 0;
}
