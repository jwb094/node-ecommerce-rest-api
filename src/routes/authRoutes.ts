import { Router } from "express";
import { loginUserController,
    registerNewUserController,
    getCurrentUserController,
    logoutUserController } from "../controllers/auth.js";
import { authenticateToken } from "../middleware/authenticate.js";

const router = Router();

router.post("/register", registerNewUserController);
router.post("/login", loginUserController);
router.post("/logout",authenticateToken,logoutUserController)
router.get("/me", authenticateToken , getCurrentUserController);

export default router;
