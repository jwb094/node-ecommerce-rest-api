import { Router } from "express";
import { authenticateToken } from "../middleware/authenticate.js";
import { updateOrderValidator } from "../validators/orderProcessValidator.js";
import {
  cancelOrderHandler,
  checkout,
  fetchAllOrders,
  fetchOrder,
  fetchOrderHistory,
  fetchOrderItems,
  updateOrder
} from "../controllers/orders.js";
import { authorizeRole } from "../middleware/authorizeRole.js";
import { validateGetOrder } from "../validators/validategetOrder.js";

const router = Router();

// Order history
router.get("/", authenticateToken, fetchOrderHistory);

//orders
router.get(
  "/all",
  authenticateToken,
  authorizeRole("admin"),
  validateGetOrder,
  fetchAllOrders,
);

// Checkout
router.post("/checkout", authenticateToken, checkout);

// Order items
router.get("/:id/items", authenticateToken, fetchOrderItems);

// Single order
router.get("/:id", authenticateToken, fetchOrder);

// change order status
router.patch(
  "/:id/status",
  authenticateToken,
  authorizeRole("admin"),
  updateOrderValidator,
  updateOrder,
);

// cancel order
router.patch(
  "/:id/cancel",
  authenticateToken,
  cancelOrderHandler,
);

export default router;
