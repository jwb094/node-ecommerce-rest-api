import { fetchAllCategories } from "../models/categoryModel.js";
import type { Category } from "../types/category.js";
export async function getAllCategories():Promise<Category[]> {
  const result = await fetchAllCategories();
  return result;
}



