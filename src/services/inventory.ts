import type { StockInventory } from "../types/products.js";
import { getInventory as getInventoryFromModel } from "../models/inventoryModel.js";


export async function getInventory():Promise<StockInventory[]>{
    return getInventoryFromModel();
}