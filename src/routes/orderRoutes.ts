import { Router } from "express";
import { authenticateToken } from "../middleware/authenticate.js";
import { checkout, fetchOrder } from "../controllers/orders.js";




const router = Router();
router.get("/:id", authenticateToken, fetchOrder);


router.post("/checkout",authenticateToken,checkout);


export default router;