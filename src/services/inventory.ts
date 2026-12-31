import type { StockInventory } from "../types/products.js";
import type { InventoryStockUpdate } from "../types/inventory.js";
import {
  adjustInventoryStockQuantity as adjustInventoryStockQuantityInModel,
  getInventoryByProductId as getInventoryByProductIdFromModel,
  getInventory as getInventoryFromModel,
} from "../models/inventoryModel.js";
import { AppError } from "../utils/AppError.js";

export async function getInventory(): Promise<StockInventory[]> {
  return getInventoryFromModel();
}

export async function adjustInventoryStockQuantity(
  productId: string,
  quantity: number,
): Promise<InventoryStockUpdate> {
  if (quantity === 0) {
    throw new AppError("Quantity must be a non-zero integer.", 400);
  }

  const currentInventory = await getInventoryByProductIdFromModel(productId);

  if (!currentInventory) {
    throw new AppError("Product not found", 404);
  }
  
  if (currentInventory.stock_quantity + quantity < 0) {
    throw new AppError("Insufficient stock for this adjustment", 409);
  }


  const updateProductStock = await adjustInventoryStockQuantityInModel(
    productId,
    quantity,
  );

  if (!updateProductStock) {
    throw new AppError("Insufficient stock for this adjustment", 409);
  }

  return updateProductStock;
}
