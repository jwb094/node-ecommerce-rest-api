import { getCategoryById } from "../models/categoryModel.js";
import {
  deleteProductById,
  fetchAllProducts,
  getProductById,
  getSoftDeletedProducts,
  newProduct,
  restoreProductById,
  softDeleteProductById,
  updateProductById,
} from "../models/productModel.js";
import type { Product } from "../types/products.js";
import { AppError } from "../utils/AppError.js";

/** validateCategoryExists implementation.
 * @param categoryId - Function input.
 */
async function validateCategoryExists(categoryId: string): Promise<void> {
  const category = await getCategoryById(Number(categoryId));
  if (!category) {
    throw new AppError("Category not found", 404);
  }
}

/** listProducts implementation.
 */
export async function listProducts(): Promise<Product[]> {
  return fetchAllProducts();
}

/** createProduct implementation.
 * @param name - Function input.
 * @param categoryId - Function input.
 * @param sku - Function input.
 * @param price - Function input.
 * @param stockQuantity - Function input.
 * @param description - Function input.
 */
export async function createProduct(
  name: string,
  categoryId: string,
  sku: string,
  price: string,
  stockQuantity: number,
  description?: string | null,
): Promise<Product> {
  const normalizedName = name.trim();
  const normalizedCategoryId = categoryId.trim();
  const normalizedSku = sku.trim();
  const normalizedPrice = price.trim();
  const normalizedDescription = description?.trim() || null;

  await validateCategoryExists(normalizedCategoryId);

  return newProduct(
    normalizedCategoryId,
    normalizedName,
    normalizedSku,
    normalizedPrice,
    stockQuantity,
    normalizedDescription,
  );
}

/** fetchProduct implementation.
 * @param productId - Function input.
 */
export async function fetchProduct(productId: string): Promise<Product> {
  return getProductById(productId);
}

/** softDeleteProduct implementation.
 * @param productId - Function input.
 */
export async function softDeleteProduct(productId: string): Promise<Product> {
  return softDeleteProductById(productId);
}

/** restoreProductFromSoftDelete implementation.
 * @param productId - Function input.
 */
export async function restoreProductFromSoftDelete(
  productId: string,
): Promise<Product> {
  return restoreProductById(productId);
}

/** permanentlyDeleteProduct implementation.
 * @param productId - Function input.
 */
export async function permanentlyDeleteProduct(productId: string): Promise<void> {
  return deleteProductById(productId);
}

/** updateProduct implementation.
 * @param productId - Function input.
 * @param name - Function input.
 * @param categoryId - Function input.
 * @param sku - Function input.
 * @param price - Function input.
 * @param stockQuantity - Function input.
 * @param description - Function input.
 */
export async function updateProduct(
  productId: string,
  name: string,
  categoryId: string,
  sku: string,
  price: string,
  stockQuantity: number,
  description: string | null,
): Promise<Product> {
 await getProductById(productId);

const normalizedCategoryId = categoryId.trim();
await validateCategoryExists(normalizedCategoryId);

  return updateProductById(
    productId,
    normalizedCategoryId,
    name.trim(),
    sku.trim(),
    price.trim(),
    stockQuantity,
    description?.trim() || null,
  );
}

/** listSoftDeletedProducts implementation.
 */
export async function listSoftDeletedProducts(): Promise<Product[]> {
  return getSoftDeletedProducts();
}
