import { Router } from "express";
import { authenticateToken } from "../middleware/authenticate.js";
import { authorizeRole } from "../middleware/authorizeRole.js";
import {
  createCategory,
  getCategories,
  getCategoryById,
  deleteCategory,
  updateCategory,
} from "../controllers/category.js";

const router = Router();

router.get("/",
  getCategories);
router.get("/:id", 
  getCategoryById);
router.post(
  "/",
  authenticateToken,
  authorizeRole("admin"),
  createCategory,
);
router.put("/:id", 
    authenticateToken,
  authorizeRole("admin"),
  updateCategory);
router.delete("/:id",
  authenticateToken,
  authorizeRole("admin"),
  deleteCategory);

export default router;