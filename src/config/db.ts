
import { Pool } from "pg";
const connectionString = process.env.DATABASE_URL;


if (!connectionString) {
throw new Error("DATABASE_URL is not defined in environment variables.");
}


// Create a reusable PostgreSQL connection pool.
export const pool = new Pool({
  connectionString: connectionString,
});

// Test the PostgreSQL database connection.
/** connectDatabase implementation.
 */
export async function connectDatabase(): Promise<void> {
  try {
    const result = await pool.query("SELECT NOW()");

    console.log("PostgreSQL database connected successfully.");
    console.log("Database server time:", result.rows[0].now);
  } catch (error) {
    console.error("Failed to connect to PostgreSQL:", error);
    process.exit(1);
  }
}
