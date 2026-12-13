
import express from "express";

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

export default app;
