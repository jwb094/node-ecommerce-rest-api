import {
  fetchAllCategories,
  featchCategoryByID,
  createCategory,
  deleteCategoryById,
  updateCategoryById,
} from "../models/categoryModel.js";
import type { Category } from "../types/category.js";
export async function getAllCategories(): Promise<Category[]> {
  const result = await fetchAllCategories();
  return result;
}

export async function newCatgeory(
  name: string,
  slug: string,
  description?: string | null,
): Promise<Category> {
  return createCategory(name, slug, description);
}

export async function fetchCategoryById(id: number): Promise<Category> {
  const result = await featchCategoryByID(id);
  return result;
}

export async function deleteCategory(id: number): Promise<void> {
  await deleteCategoryById(id);
}

export async function editCategory(
  categoryId: number,
  name: string,
  slug: string,
  description: string | null,
): Promise<Category> {
  return updateCategoryById(categoryId, name, slug, description);
}
