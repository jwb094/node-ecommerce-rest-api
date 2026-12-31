
import "dotenv/config";
import app from "./app.js";
import { connectDatabase } from "./config/db.js";

// Define the server port.
const PORT = Number(process.env.PORT) || 3000;

// Start the server.

/** startServer implementation.
 */
async function startServer(): Promise<void> {
  // Connect to the database.
  await connectDatabase();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
