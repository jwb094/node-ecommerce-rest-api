import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError.js";
import { 
  adjustInventoryStockQuantity as adjustInventoryStockQuantityService, 
  getInventory as getInventoryService } from "../services/inventory.js";

export async function getInventoryController(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<Response | void> {
  try {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }
    if (req.user.role !== "admin") {
      throw new AppError("You do not have permission to access inventory", 403);
    }

    const result = await getInventoryService();
    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    return next(error);
  }
}

export async function adjustInventoryStockQuantityController(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<Response | void> {
  try {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }
    if (req.user.role !== "admin") {
      throw new AppError("You do not have permission to access inventory", 403);
    }

    const productId = String(req.params.productId);
    const quantity = req.body.quantity;

    const result = await adjustInventoryStockQuantityService(productId,quantity);
    return res.status(200).json({
      success: true,
      data: result,
      message: "Inventory stock adjusted successfully",
    });
  } catch (error) {
    return next(error);
  }
}
