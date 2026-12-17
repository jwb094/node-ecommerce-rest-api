import { fetchAllCategories,
  featchCategoryByID,
  createCategory,
  deleteCategoryById } from "../models/categoryModel.js";
import type { Category } from "../types/category.js";
export async function getAllCategories():Promise<Category[]> {
  const result = await fetchAllCategories();
  return result;
}


export async function newCatgeory(
  name:string,
  slug:string,
  description?:string | null
){
  return createCategory(name,slug,description);
}


export async function fetchCategoryById(id:number) {
  const result = await featchCategoryByID(id);
  return result;

}


export async function deleteCategory(id:number){
 const result = await deleteCategoryById(id);
  return result;
}