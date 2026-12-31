import { Router } from "express";
import { createCartController,
    getActiveCartController,
    addToCartController,
    updateProductQuantityInCartController,
    deleteProductFromCartController,
    clearCustomerCartController,
getCustomerCartTotalController } from "../controllers/cartController.js";
import { authenticateToken } from "../middleware/authenticate.js";
import { addToCartValidator } from "../validators/shoppingCartValidator.js";
import { updateProductQuantityValidator } from "../validators/updateProductQuantityValidator.js";

const router = Router();
router.get("/", authenticateToken, getActiveCartController);
router.get("/total", authenticateToken, getCustomerCartTotalController);
router.post("/", authenticateToken, createCartController);
router.post("/items", authenticateToken, addToCartValidator ,addToCartController);
router.patch("/items/:productId",
    authenticateToken,updateProductQuantityValidator,
    updateProductQuantityInCartController);
router.delete("/items/:productId",authenticateToken,deleteProductFromCartController);
router.delete("/",authenticateToken,clearCustomerCartController);
export default router;
