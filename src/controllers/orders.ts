import type { NextFunction, Request, Response } from "express";
import {
  cancelOrder,
  changeOrderPaymentStatus,
  changeOrderStatus,
  checkoutCart,
  getOrderByIdForUser,
  getOrderHistory,
  getOrderItemsForUser,
  getOrders,
} from "../services/order.js";
import { AppError } from "../utils/AppError.js";
import { Order } from "../types/order.types.js";

/**
 * Retrieves an order visible to the authenticated user.
 *
 * @param req - Request containing the order ID and authenticated user.
 * @param res - Response used to return the order.
 * @param next - Forwards errors to the error-handling middleware.
 */
export async function fetchOrderController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }
    const orderId = String(req.params.id);
    const userId = req.user.id;
    const userRole = req.user.role;
    const order = await getOrderByIdForUser(orderId, userId, userRole);
    res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Retrieves the items for an order visible to the authenticated user.
 *
 * @param req - Request containing the order ID and authenticated user.
 * @param res - Response used to return the order items.
 * @param next - Forwards errors to the error-handling middleware.
 */
export async function fetchOrderItemsController(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<Response | void> {
  try {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }
    const orderId = String(req.params.id);
    const userId = req.user.id;
    const userRole = req.user.role;

    const items = await getOrderItemsForUser(orderId, userId, userRole);

    res.status(200).json({
      success: true,
      data: items,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Retrieves the authenticated user's order history.
 *
 * @param req - Request containing the authenticated user.
 * @param res - Response used to return the order history.
 * @param next - Forwards errors to the error-handling middleware.
 */
export async function fetchOrderHistoryController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }

    const userId = req.user.id;
    const orders = await getOrderHistory(userId);

    res.status(200).json({
      success: true,
      data: orders,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Checks out the authenticated user's cart using the submitted shipping address.
 *
 * @param req - Request containing the shipping address and authenticated user.
 * @param res - Response used to return the created order.
 * @param next - Forwards errors to the error-handling middleware.
 */
export async function checkoutController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }
    const shippingAddress = req.body.shippingAddress;
    const order = await checkoutCart(req.user.id, shippingAddress);
    res.status(201).json({
      success: true,
      data: order,
      message: "Checkout successful",
    });
    // Your implementation
  } catch (error) {
    next(error);
  }
}

/** updateOrderController implementation.
 * @param req - Function input.
 * @param res - Function input.
 * @param next - Function input.
 */
export async function updateOrderController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  // Your implementation
  try {
    const orderId = String(req.params.id);
    const orderStatus = req.body.status as Order["status"];
    const order = await changeOrderStatus(orderId, orderStatus);
    res.status(200).json({
      success: true,
      data: order,
      message: "order status updated",
    });
  } catch (error) {
    next(error);
  }
}

/** cancelOrderHandlerController implementation.
 * @param req - Function input.
 * @param res - Function input.
 * @param next - Function input.
 */
export async function cancelOrderHandlerController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }

    const orderId = String(req.params.id);
    const userId = req.user.id;
    const userRole = req.user.role;

    const order = await cancelOrder(orderId, userId, userRole);

    res.status(200).json({
      success: true,
      data: order,
      message: "order has been cancelled",
    });
  } catch (error) {
    next(error);
  }
}

/** fetchAllOrdersController implementation.
 * @param req - Function input.
 * @param res - Function input.
 * @param next - Function input.
 */
export async function fetchAllOrdersController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }

    if (req.user.role !== "admin") {
      throw new AppError(
        "You do not have permission to access these orders",
        403,
      );
    }

    const limit = Number(req.query.limit ?? 10);
    const page = Number(req.query.page ?? 1);
    const status =
      typeof req.query.status === "string" ? req.query.status : undefined;
    const orders = await getOrders(limit, page, status);

    res.status(200).json({
      success: true,
      data: orders.orders,
      page: orders.currentPage,
      limit: orders.limit,
      total: orders.totalOrders,
      totalPages: orders.totalPages,
      hasNextPage: orders.currentPage < orders.totalPages,
      hasPreviousPage: orders.currentPage > 1,
    });
  } catch (error) {
    next(error);
  }
}

/** updateOrderPaymentStatusController implementation.
 * @param req - Function input.
 * @param res - Function input.
 * @param next - Function input.
 */
export async function updateOrderPaymentStatusController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }

       if (req.user.role !== "admin") {
      throw new AppError(
        "You do not have permission to access these orders",
        403,
      );
    }

    const orderId = String(req.params.id);
    const paymentStatus = req.body.payment_status;

    const updatedOrder = await changeOrderPaymentStatus(orderId, paymentStatus);

    return res.status(200).json({
      success: true,
      data: updatedOrder,
      message: "order payment status updated",
    });
  } catch (error) {
    next(error);
  }
}
