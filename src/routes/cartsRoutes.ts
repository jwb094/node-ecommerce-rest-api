import { Router } from "express";
import { getActiveCart } from "../controllers/cartController.js";
import { authenticateToken } from "../middleware/authenticate.js";

const router = Router();
router.get("/", authenticateToken, getActiveCart);

export default router;
