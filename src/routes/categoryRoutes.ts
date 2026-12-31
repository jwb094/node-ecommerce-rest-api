import { Router } from "express";
import { authenticateToken } from "../middleware/authenticate.js";
import { authorizeRole } from "../middleware/authorizeRole.js";
import {
  createCategoryController,
  getCategoriesController,
  getCategoryByIdController,
  deleteCategoryController,
  updateCategoryController,
} from "../controllers/category.js";

const router = Router();

router.get("/",
  getCategoriesController);
router.get("/:id", 
  getCategoryByIdController);
router.post(
  "/",
  authenticateToken,
  authorizeRole("admin"),
  createCategoryController,
);
router.put("/:id", 
    authenticateToken,
  authorizeRole("admin"),
  updateCategoryController);
router.delete("/:id",
  authenticateToken,
  authorizeRole("admin"),
  deleteCategoryController);

export default router;
