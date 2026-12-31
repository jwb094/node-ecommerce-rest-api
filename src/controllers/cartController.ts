import type { NextFunction, Request, Response } from "express";
import {
  addItemToCart,
  clearCustomerCart,
  createActiveCart,
  eraseProductFromCart,
  fetchActiveCartByUserId,
  updateCartItemQuantity,
  getCartTotal
} from "../services/shoppingCart.js";
import { AppError } from "../utils/AppError.js";

/** getActiveCartController implementation.
 * @param req - Function input.
 * @param res - Function input.
 * @param next - Function input.
 */
export async function getActiveCartController(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<Response | void> {
  try {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }

    const cart = await fetchActiveCartByUserId(req.user.id);
    return res.status(200).json({
      success: true,
      data: cart,
    });
  } catch (error) {
    return next(error);
  }
}

/** createCartController implementation.
 * @param req - Function input.
 * @param res - Function input.
 * @param next - Function input.
 */
export async function createCartController(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<Response | void> {
  try {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }

    const result = await createActiveCart(req.user.id);

    return res.status(result.created ? 201 : 200).json({
      success: true,
      data: result.cart,
    });
  } catch (error) {
    return next(error);
  }
}

/** addToCartController implementation.
 * @param req - Function input.
 * @param res - Function input.
 * @param next - Function input.
 */
export async function addToCartController(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<Response | void> {
  try {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }

    const result = await addItemToCart(
      req.user.id,
      String(req.body.productId).trim(),
      req.body.quantity,
    );

    return res.status(200).json({
      success: true,
      message: result.stockLimited
        ? "Item added to cart. Quantity was limited by available stock."
        : "Item added to cart successfully.",
      data: result.cartItem,
      stockLimited: result.stockLimited,
    });
  } catch (error) {
    return next(error);
  }
}


/** updateProductQuantityInCartController implementation.
 * @param req - Function input.
 * @param res - Function input.
 * @param next - Function input.
 */
export async function updateProductQuantityInCartController  (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<Response | void>{
    try {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }


    const result = await updateCartItemQuantity(
      req.user.id,
      String(req.params.productId).trim(),
      req.body.quantity,
    );

    return res.status(200).json({
      success: true,
      message: result.message,
      data: result.cartItem,
      stockLimited: result.stockLimited,
    });
  } catch (error) {
    return next(error);
  }
}

/** deleteProductFromCartController implementation.
 * @param req - Function input.
 * @param res - Function input.
 * @param next - Function input.
 */
export async function deleteProductFromCartController(  req: Request,
  res: Response,
  next: NextFunction,
): Promise<Response | void> {
    try {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }


    const result = await eraseProductFromCart(
      req.user.id,
      String(req.params.productId).trim()
    );

    return res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    return next(error);
  }
}


/** clearCustomerCartController implementation.
 * @param req - Function input.
 * @param res - Function input.
 * @param next - Function input.
 */
export async function clearCustomerCartController(  req: Request,
  res: Response,
  next: NextFunction,
): Promise<Response | void> {
    try {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }


    const result = await clearCustomerCart(req.user.id);

    return res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    return next(error);
  }
}


/** getCustomerCartTotalController implementation.
 * @param req - Function input.
 * @param res - Function input.
 * @param next - Function input.
 */
export async function getCustomerCartTotalController(  req: Request,
  res: Response,
  next: NextFunction,
): Promise<Response | void> {
    try {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }

    const result = await getCartTotal(req.user.id);

    return res.status(200).json({
      success: true,
      message: result,
    });
  } catch (error) {
    return next(error);
  }
}
