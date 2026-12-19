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
router.post("/", createProductValidator, createProduct);
router.get("/recycle-bin", 
    authenticateToken,
     authorizeRole("admin"), 
     getDeletedProducts);
router.get("/:id", validateProductId, getProductById);
router.put("/:id", validateProductId, updateProductValidator, updateProduct);
router.delete(
  "/:id/permanent",
  validateProductId,
  authenticateToken,
  authorizeRole("admin"),
  deleteProduct,
);
router.delete(
  "/:id",
  validateProductId,
  authenticateToken,
  authorizeRole("admin"),
  softDeleteProduct,
);
router.patch(
  "/:id/restore",
  validateProductId,
  authenticateToken,
  authorizeRole("admin"),
  restoreProductFromSoftDelete,
);


export default router;
