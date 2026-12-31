import { Router } from "express";
import { authenticateToken } from "../middleware/authenticate.js";
import { updateOrderValidator } from "../validators/orderProcessValidator.js";
import {
  cancelOrderHandlerController,
  checkoutController,
  fetchAllOrdersController,
  fetchOrderController,
  fetchOrderHistoryController,
  fetchOrderItemsController,
  updateOrderController,
  updateOrderPaymentStatusController,
} from "../controllers/orders.js";
import { authorizeRole } from "../middleware/authorizeRole.js";
import { validateGetOrder } from "../validators/validategetOrder.js";
import { updatePaymentStatusValidator } from "../validators/updatePaymentStatusValidator.js";

const router = Router();

// Order history
router.get("/", authenticateToken, fetchOrderHistoryController);

//orders
router.get(
  "/all",
  authenticateToken,
  authorizeRole("admin"),
  validateGetOrder,
  fetchAllOrdersController,
);

// Checkout
router.post("/checkoutController", authenticateToken, checkoutController);

// Order items
router.get("/:id/items", authenticateToken, fetchOrderItemsController);

// Single order
router.get("/:id", authenticateToken, fetchOrderController);

// change order status
router.patch(
  "/:id/status",
  authenticateToken,
  authorizeRole("admin"),
  updateOrderValidator,
  updateOrderController,
);

router.patch(
  "/:id/payment-status",
  authenticateToken,
  authorizeRole("admin"),
  updatePaymentStatusValidator,
  updateOrderPaymentStatusController,
);

// cancel order
router.patch(
  "/:id/cancel",
  authenticateToken,
  cancelOrderHandlerController,
);

export default router;
