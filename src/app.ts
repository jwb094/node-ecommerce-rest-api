
import express from "express";
import categoryRoutes from "./routes/categoryRoutes.js"
// Create an Express application.
const app = express();

// Parse incoming JSON request bodies.
app.use(express.json());

// API health-check endpoint.
app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "E-commerce API is running",
  });
});

app.use("/api/categories", categoryRoutes);

export default app;
