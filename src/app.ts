
import express from "express";
import categoryRoutes from "./routes/categoryRoutes.js"
import productRoutes from "./routes/productRoutes.js"
import authRoutes from "./routes/authRoutes.js"
import cartsRoutes from "./routes/cartsRoutes.js"
import { errorHandler } from "./middleware/errorHandler.js";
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



app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/carts", cartsRoutes);
// Centralised error handling — keep this last.
app.use(errorHandler);

export default app;
