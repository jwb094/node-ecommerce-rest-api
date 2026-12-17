import {
  fetchAllCategories,
  getCategoryById,
  createCategory,
  deleteCategoryById,
  updateCategoryById,
} from "../models/categoryModel.js";
import type { Category } from "../types/category.js";
export async function getAllCategories(): Promise<Category[]> {
  return fetchAllCategories();
}

export async function newCategory(
  name: string,
  slug: string,
  description?: string | null,
): Promise<Category> {
  return createCategory(name, slug, description);
}

export async function fetchCategoryById(
  id: number,
): Promise<Category | undefined> {
  const result = await getCategoryById(id);
  return result;
}

export async function RemoveCategoryById(id: number): Promise<void> {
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
