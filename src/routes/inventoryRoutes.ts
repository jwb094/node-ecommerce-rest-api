import { Router } from "express";
import { adjustInventoryStockQuantityController, getInventoryController } from "../controllers/inventoryController.js";
import { authenticateToken } from "../middleware/authenticate.js";
import { authorizeRole } from "../middleware/authorizeRole.js";
import { validateStockCount } from "../validators/validateStockCount.js";
const router = Router();



// Order history
router.get("/",
    authenticateToken,
    authorizeRole('admin'),
    getInventoryController);




router.patch("/inventory/:productId/adjust",
    authenticateToken,
    authorizeRole('admin'),
    validateStockCount,
    adjustInventoryStockQuantityController);


export default router;