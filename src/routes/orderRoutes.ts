import { Router } from "express";
import { authenticateToken } from "../middleware/authenticate.js";
import {
  checkout,
  fetchOrder,
  fetchOrderHistory,
  fetchOrderItems,
} from "../controllers/orders.js";

const router = Router();

// Order history
router.get("/", authenticateToken, fetchOrderHistory);

// Checkout
router.post("/checkout", authenticateToken, checkout);

// Order items
router.get("/:id/items", authenticateToken, fetchOrderItems);

// Single order
router.get("/:id", authenticateToken, fetchOrder);

export default router;