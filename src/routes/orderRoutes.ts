import { Router } from "express";
import { authenticateToken } from "../middleware/authenticate.js";
import { checkout, fetchOrder, fetchOrderHistory, fetchOrderItems } from "../controllers/orders.js";




const router = Router();
router.get("/", authenticateToken, fetchOrderHistory);
router.get("/:id", authenticateToken, fetchOrder);
router.get("/:id/items", authenticateToken, fetchOrder);
router.post("/:id/items",authenticateToken,fetchOrderItems)

router.post("/checkout",authenticateToken,checkout);


export default router;