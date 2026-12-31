import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError.js";
import {
  getAllCategories,
  fetchCategoryById,
  newCategory,
  RemoveCategoryById,
  editCategory,
} from "../services/category.js";
import type { Category } from "../types/category.js";

/** createCategoryController implementation.
 * @param req - Function input.
 * @param res - Function input.
 * @param next - Function input.
 */
export async function createCategoryController(
  req: Request,
  res: Response,
  next: NextFunction,
):Promise<Response | void> {
  try {
    if (typeof req.body.name !== "string") {
      throw new AppError("name must be a string", 400);
    }

    if (typeof req.body.slug !== "string") {
      throw new AppError("slug must be a string", 400);
    }

    if (
      req.body.description !== undefined &&
      req.body.description !== null &&
      typeof req.body.description !== "string"
    ) {
      throw new AppError("description must be a string", 400);
    }

    const name = req.body.name.trim();

    const slug = req.body.slug.trim();

    const description = req.body.description?.trim() ?? null;

    if (!name || !slug) {
      throw new AppError("Name and slug cannot be empty", 400);
    }

    const result = await newCategory(name, slug, description);

    return res.status(201).json({
      success: true,
      message: "New Category has been created",
      data: result,
    });
  } catch (error) {
    return next(error);
  }
}

/** getCategoriesController implementation.
 * @param _req - Function input.
 * @param res - Function input.
 * @param next - Function input.
 */
export async function getCategoriesController(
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

/** getCategoryByIdController implementation.
 * @param req - Function input.
 * @param res - Function input.
 * @param next - Function input.
 */
export async function getCategoryByIdController(
  req: Request,
  res: Response,
  next: NextFunction,
):Promise<Response | void> {
  try {
    // 1. Convert the route parameter to a numeric ID.
    const catId = Number(req.params.id);

    // 2. Validate the movie ID.
    if (!Number.isInteger(catId) || catId < 1) {
      throw new AppError("Please provide a valid positive integer ID", 400);
    }
    const category: Category | undefined = await fetchCategoryById(catId);

    if (!category) {
      throw new AppError("Category not found.", 404);
    }

    return res.status(200).json({
      success: true,
      message: "Category retrieved successfully",
      data: category,
    });
  } catch (error) {
    return next(error);
  }
}

/** updateCategoryController implementation.
 * @param req - Function input.
 * @param res - Function input.
 * @param next - Function input.
 */
export async function updateCategoryController(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<Response | void> {
  try {
    const catId = Number(req.params.id);

    // 2. Validate the movie ID.
    if (!Number.isInteger(catId) || catId < 1) {
      throw new AppError("Please provide a valid positive integer ID", 400);
    }

    if (typeof req.body.name !== "string") {
      throw new AppError("name must be a string", 400);
    }

    if (typeof req.body.slug !== "string") {
      throw new AppError("slug must be a string", 400);
    }

    if (
      req.body.description !== undefined &&
      req.body.description !== null &&
      typeof req.body.description !== "string"
    ) {
      throw new AppError("description must be a string", 400);
    }

    const name = req.body.name.trim();

    const slug = req.body.slug.trim();

    const description = req.body.description?.trim() ?? null;

    if (!name || !slug) {
      throw new AppError("Name and slug cannot be empty", 400);
    }

    const newCategory = await editCategory(catId, name, slug, description);

    return res.status(200).json({
      success: true,
      data: newCategory,
      message: "Category has been successfully updated",
    });
  } catch (error) {
    return next(error);
  }
}

/** deleteCategoryController implementation.
 * @param req - Function input.
 * @param res - Function input.
 * @param next - Function input.
 */
export async function deleteCategoryController(
  req: Request,
  res: Response,
  next: NextFunction,
):Promise<Response | void> {
  try {
    // 1. Convert the route parameter to a numeric ID.
    const catId = Number(req.params.id);

    // 2. Validate the movie ID.
    if (!Number.isInteger(catId) || catId < 1) {
      throw new AppError("Please provide a valid positive integer ID", 400);
    }

    await RemoveCategoryById(catId);

    return res.status(200).json({
      success: true,
      message: "Category has been deleted successfully",
    });
  } catch (error) {
    return next(error);
  }
}
