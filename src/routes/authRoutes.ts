import { Router } from "express";
import { loginUser, registerNewUser,getCurrentUser } from "../controllers/auth.js";
import { authenticateToken } from "../middleware/authenticate.js";

const router = Router();

router.post("/register", registerNewUser);
router.post("/login", loginUser);
router.get("/me", authenticateToken , getCurrentUser);

export default router;