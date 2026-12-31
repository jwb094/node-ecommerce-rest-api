import { Router } from "express";
import {
  createProductController,
  deleteProductController,
  getDeletedProductsController,
  getProductByIdController,
  getProductsController,
  restoreProductFromSoftDeleteController,
  softDeleteProductController,
  updateProductController,
} from "../controllers/products.js";
import { validateProductId } from "../validators/productValidator.js";
import { createProductValidator } from "../validators/createProductValidator.js";
import { updateProductValidator } from "../validators/updateProductValidator.js";
import { authenticateToken } from "../middleware/authenticate.js";
import { authorizeRole } from "../middleware/authorizeRole.js";

const router = Router();
router.get("/", getProductsController);

router.get(
  "/recycle-bin",
  authenticateToken,
  authorizeRole("admin"),
  getDeletedProductsController,
);

router.get("/:id", validateProductId, getProductByIdController);

// Admin-only product management
router.post(
  "/",
  authenticateToken,
  authorizeRole("admin"),
  createProductValidator,
  createProductController,
);

router.put(
  "/:id",
  authenticateToken,
  authorizeRole("admin"),
  validateProductId,
  updateProductValidator,
  updateProductController,
);

// More specific DELETE route first
router.delete(
  "/:id/permanent",
  authenticateToken,
  authorizeRole("admin"),
  validateProductId,
  deleteProductController,
);

router.delete(
  "/:id",
  authenticateToken,
  authorizeRole("admin"),
  validateProductId,
  softDeleteProductController,
);

router.patch(
  "/:id/restore",
  authenticateToken,
  authorizeRole("admin"),
  validateProductId,
  restoreProductFromSoftDeleteController,
);

export default router;
