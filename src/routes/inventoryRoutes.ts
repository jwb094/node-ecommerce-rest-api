import { Router } from "express";
import { getInventoryController } from "../controllers/inventoryController.js";
import { authenticateToken } from "../middleware/authenticate.js";
import { authorizeRole } from "../middleware/authorizeRole.js";
const router = Router();



// Order history
router.get("/",
    authenticateToken,
    authorizeRole('admin'),
    getInventoryController);


export default router;