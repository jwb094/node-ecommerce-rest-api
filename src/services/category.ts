import { fetchAllCategories,featchCategoryByID } from "../models/categoryModel.js";
import type { Category } from "../types/category.js";
export async function getAllCategories():Promise<Category[]> {
  const result = await fetchAllCategories();
  return result;
}


export async function newCatgeory(
  name:String,
  slug:string,
  description?:string | null
){

}


export async function fetchCategoryById(id:number) {
  const result = await featchCategoryByID(id);
  return result;

}
