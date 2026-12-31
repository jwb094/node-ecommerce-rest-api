import {
  fetchAllCategories,
  getCategoryById,
  createCategory,
  deleteCategoryById,
  updateCategoryById,
} from "../models/categoryModel.js";
import type { Category } from "../types/category.js";
/** getAllCategories implementation.
 */
export async function getAllCategories(): Promise<Category[]> {
  return fetchAllCategories();
}

/** newCategory implementation.
 * @param name - Function input.
 * @param slug - Function input.
 * @param description - Function input.
 */
export async function newCategory(
  name: string,
  slug: string,
  description?: string | null,
): Promise<Category> {
  return createCategory(name, slug, description);
}

/** fetchCategoryById implementation.
 * @param id - Function input.
 */
export async function fetchCategoryById(
  id: number,
): Promise<Category | undefined> {
  const result = await getCategoryById(id);
  return result;
}

/** RemoveCategoryById implementation.
 * @param id - Function input.
 */
export async function RemoveCategoryById(id: number): Promise<void> {
  await deleteCategoryById(id);
}

/** editCategory implementation.
 * @param categoryId - Function input.
 * @param name - Function input.
 * @param slug - Function input.
 * @param description - Function input.
 */
export async function editCategory(
  categoryId: number,
  name: string,
  slug: string,
  description: string | null,
): Promise<Category> {
  return updateCategoryById(categoryId, name, slug, description);
}
