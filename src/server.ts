
import "dotenv/config";
import app from "./app.js";

// Define the server port.
const PORT = Number(process.env.PORT) || 3000;

// Start the Express server.
app.listen(PORT, () => {
  console.log(`E-commerce API running on port ${PORT}`);
});
