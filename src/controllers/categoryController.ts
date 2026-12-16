import type { NextFunction, Request, Response } from "express";
import { getAllCategories } from "../services/category.js";

export async function getCategories(
  _req: Request,
  res: Response,
  next: NextFunction,
): Promise<Response | void> {
  try {
    const categories = await getAllCategories();
    return res.status(200).json({
      success: true,
      data: categories,
    });
  } catch (error) {
    return next(error);
  }
}

export async function createCategory(_req: Request, res: Response) {

    
}
