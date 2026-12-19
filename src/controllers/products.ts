import type { NextFunction, Request, Response } from "express";
import {
  createProduct as createProductService,
  fetchProduct,
  listProducts,
  listSoftDeletedProducts,
  permanentlyDeleteProduct,
  restoreProductFromSoftDelete as restoreProductService,
  softDeleteProduct as softDeleteProductService,
  updateProduct as updateProductService,
} from "../services/products.js";

export async function createProduct(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<Response | void> {
  try {
    const product = await createProductService(
      req.body.name,
      req.body.category_id,
      req.body.sku,
      req.body.price,
      req.body.stock_quantity,
      req.body.description,
    );
    return res.status(201).json({
      success: true,
      message: "New Product has been created",
      data: product,
    });
  } catch (error) {
    return next(error);
  }
}

export async function getProducts(
  _req: Request,
  res: Response,
  next: NextFunction,
): Promise<Response | void> {
  try {
    const products = await listProducts();
    return res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    return next(error);
  }
}

export async function getProductById(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<Response | void> {
  try {
    const product = await fetchProduct(req.params.id as string);
    return res.status(200).json({
      success: true,
      message: "Product retrieved successfully",
      data: product,
    });
  } catch (error) {
    return next(error);
  }
}

export async function getDeletedProducts(
  _req: Request,
  res: Response,
  next: NextFunction,
): Promise<Response | void> {
  try {
    const products = await listSoftDeletedProducts();
    return res.status(200).json({ success: true, data: products });
  } catch (error) {
    return next(error);
  }
}

export async function updateProduct(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<Response | void> {
  try {
    const product = await updateProductService(
      req.params.id as string,
      req.body.name,
      req.body.category_id,
      req.body.sku,
      req.body.price,
      req.body.stock_quantity,
      req.body.description,
    );
    return res.status(200).json({
      success: true,
      data: product,
      message: "Product updated successfully",
    });
  } catch (error) {
    return next(error);
  }
}

export async function softDeleteProduct(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<Response | void> {
  try {
    const product = await softDeleteProductService(req.params.id as string);

    return res.status(200).json({
      success: true,
      message: "Product has been moved to the recycle bin",
      data: product,
    });
  } catch (error) {
    return next(error);
  }
}

export async function restoreProductFromSoftDelete(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<Response | void> {
  try {
    const product = await restoreProductService(req.params.id as string);
    return res.status(200).json({
      success: true,
      message: "Product restored successfully",
      data: product,
    });
  } catch (error) {
    return next(error);
  }
}

export async function deleteProduct(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<Response | void> {
  try {
    await permanentlyDeleteProduct(req.params.id as string);
    return res.status(200).json({
      success: true,
      message: "Product permanently deleted",
    });
  } catch (error) {
    return next(error);
  }
}
