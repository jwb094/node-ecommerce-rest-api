import { Router } from "express";
import { authenticateToken } from "../middleware/authenticate.js";
import { checkout } from "../controllers/orders.js";




const router = Router();

router.post("/",authenticateToken,checkout);


export default router;