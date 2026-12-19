import { Router } from "express";
import {
  createProduct,
  deleteProduct,
  getDeletedProducts,
  getProductById,
  getProducts,
  restoreProductFromSoftDelete,
  softDeleteProduct,
  updateProduct,
} from "../controllers/products.js";
import { validateProductId } from "../validators/productValidator.js";
import { createProductValidator } from "../validators/createProductValidator.js";
import { updateProductValidator } from "../validators/updateProductValidator.js";
import { authenticateToken } from "../middleware/authenticate.js";
import { authorizeRole } from "../middleware/authorizeRole.js";

const router = Router();
router.get("/", getProducts);

router.get(
  "/recycle-bin",
  authenticateToken,
  authorizeRole("admin"),
  getDeletedProducts,
);

router.get("/:id", validateProductId, getProductById);

// Admin-only product management
router.post(
  "/",
  authenticateToken,
  authorizeRole("admin"),
  createProductValidator,
  createProduct,
);

router.put(
  "/:id",
  authenticateToken,
  authorizeRole("admin"),
  validateProductId,
  updateProductValidator,
  updateProduct,
);

// More specific DELETE route first
router.delete(
  "/:id/permanent",
  authenticateToken,
  authorizeRole("admin"),
  validateProductId,
  deleteProduct,
);

router.delete(
  "/:id",
  authenticateToken,
  authorizeRole("admin"),
  validateProductId,
  softDeleteProduct,
);

router.patch(
  "/:id/restore",
  authenticateToken,
  authorizeRole("admin"),
  validateProductId,
  restoreProductFromSoftDelete,
);

export default router;