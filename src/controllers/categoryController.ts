import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError.js";
import {
  getAllCategories,
  fetchCategoryById,
  newCatgeory,
  deleteCategory,
} from "../services/category.js";
import type { Category } from "../types/category.js";
export async function getCategories(
  _req: Request,
  res: Response,
  next: NextFunction,
): Promise<Response | void> {
  try {
    const categories: Category[] = await getAllCategories();
    return res.status(200).json({
      success: true,
      data: categories,
    });
  } catch (error) {
    return next(error);
  }
}

export async function createCategory(req: Request, res: Response) {
  const name = req.body.name.trim();

  const slug = req.body.slug.trim();

  const description = req.body.description.trim() ?? null;

  const newCategory = await newCatgeory(name, slug, description);

  return res.status(200).json({
    success: true,
    message: "New Category has been created",
    data: newCategory,
  });
}

export async function getCategoryById(req: Request, res: Response) {
  // 1. Convert the route parameter to a numeric ID.
  const catId = Number(req.params.id);

  // 2. Validate the movie ID.
  if (!Number.isInteger(catId) || catId < 1) {
    throw new Error("Please provide a valid positive integer ID");
  }
  const category: Category = await fetchCategoryById(catId);
  return res.status(200).json({
    success: true,
    data: category,
  });
}

export async function deleteCategoryController(req: Request, res: Response,  next: NextFunction,) {
  try {
    // 1. Convert the route parameter to a numeric ID.
    const catId = Number(req.params.id);

    // 2. Validate the movie ID.
    if (!Number.isInteger(catId) || catId < 1) {
      throw new AppError("Please provide a valid positive integer ID", 400); 
    }

    await deleteCategory(catId);

    return res.status(200).json({
      success: true,
      message: "Category has been deleted successfully",
    });
  } catch (error) {
    return next(error);
  }
}

export async function updateCategory(_req: Request, res: Response) {}
