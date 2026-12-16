import { fetchAllCategories } from "../models/categoryModel.js";

export async function getAllCategories() {
  const result = await fetchAllCategories();
  return result;
}


