import { Request, Response } from "express";
import OrderItem from "../models/OrderItem";
import { AppError } from "../errors/AppError";
import { asyncHandler } from "../utils/asyncHandler";

// CREATE
export const createOrderItem = asyncHandler(async (req: Request, res: Response) => {

  const { orderId, menuItemId, quantity } = req.body;

  const orderItem = await OrderItem.create({
    orderId,
    menuItemId,
    quantity,
  });

  res.status(201).json(orderItem);

});

// GET ALL
export const getOrderItems = asyncHandler(async (req: Request, res: Response) => {

  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;

  const orderItems = await OrderItem.find()
    .populate("orderId")
    .populate("menuItemId")
    .skip((page - 1) * limit)
    .limit(limit);

  res.status(200).json({
    page,
    limit,
    orderItems,
  });

});

// GET BY ID
export const getOrderItemById = asyncHandler(async (req: Request, res: Response) => {

  const orderItem = await OrderItem.findById(req.params.id)
    .populate("orderId")
    .populate("menuItemId");

  if (!orderItem) {
    throw new AppError("Order item not found", 404);
  }

  res.status(200).json(orderItem);

});

// UPDATE
export const updateOrderItem = asyncHandler(async (req: Request, res: Response) => {

  const orderItem = await OrderItem.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
      new: true,
      runValidators: true,
    }
  )
    .populate("orderId")
    .populate("menuItemId");

  if (!orderItem) {
    throw new AppError("Order item not found", 404);
  }

  res.status(200).json(orderItem);

});

// DELETE
export const deleteOrderItem = asyncHandler(async (req: Request, res: Response) => {

  const orderItem = await OrderItem.findByIdAndDelete(req.params.id);

  if (!orderItem) {
    throw new AppError("Order item not found", 404);
  }

  res.status(200).json({
    message: "Order item deleted successfully",
  });

});