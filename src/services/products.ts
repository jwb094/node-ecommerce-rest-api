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

async function validateCategoryExists(categoryId: string): Promise<void> {
  const category = await getCategoryById(Number(categoryId));
  if (!category) {
    throw new AppError("Category not found", 404);
  }
}

export async function listProducts(): Promise<Product[]> {
  return fetchAllProducts();
}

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

export async function fetchProduct(productId: string): Promise<Product> {
  return getProductById(productId);
}

export async function softDeleteProduct(productId: string): Promise<Product> {
  return softDeleteProductById(productId);
}

export async function restoreProductFromSoftDelete(
  productId: string,
): Promise<Product> {
  return restoreProductById(productId);
}

export async function permanentlyDeleteProduct(productId: string): Promise<void> {
  return deleteProductById(productId);
}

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

export async function listSoftDeletedProducts(): Promise<Product[]> {
  return getSoftDeletedProducts();
}
