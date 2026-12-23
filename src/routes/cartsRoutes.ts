import { Router } from "express";
import { createCart, 
    getActiveCart,
    addToCart,
    updateProductQuantityInCart,
    deleteProductFromCart, 
    clearCustomerCartController,
getCustomerCartTotal } from "../controllers/cartController.js";
import { authenticateToken } from "../middleware/authenticate.js";
import { addToCartValidator } from "../validators/shoppingCartValidator.js";
import { updateProductQuantityValidator } from "../validators/updateProductQuantityValidator.js";

const router = Router();
router.get("/", authenticateToken, getActiveCart);
router.get("/total", authenticateToken, getCustomerCartTotal);
router.post("/", authenticateToken, createCart);
router.post("/items", authenticateToken, addToCartValidator ,addToCart);
router.patch("/items/:productId",
    authenticateToken,updateProductQuantityValidator,
    updateProductQuantityInCart);
router.delete("/items/:productId",authenticateToken,deleteProductFromCart);
router.delete("/",authenticateToken,clearCustomerCartController);
export default router;
