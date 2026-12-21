import { Router } from "express";
import { createCart, getActiveCart,addToCart } from "../controllers/cartController.js";
import { authenticateToken } from "../middleware/authenticate.js";
import { addToCartValidator } from "../validators/shoppingCartValidator.js";

const router = Router();
router.get("/", authenticateToken, getActiveCart);
router.post("/", authenticateToken, createCart);
router.post("/items", authenticateToken, addToCartValidator ,addToCart)
export default router;
