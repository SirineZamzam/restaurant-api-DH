import { Request, Response } from "express";
import Order from "../models/Order";
import { AppError } from "../errors/AppError";
import { asyncHandler } from "../utils/asyncHandler";

// CREATE
export const createOrder = asyncHandler(async (req: Request, res: Response) => {

  const { customerId, employeeId, order_date, total_amount } = req.body;

  const order = await Order.create({
    customerId,
    employeeId,
    order_date,
    total_amount,
  });

  res.status(201).json(order);

});

// GET ALL
export const getOrders = asyncHandler(async (req: Request, res: Response) => {

  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;

  const orders = await Order.find()
    .populate("customerId")
    .populate("employeeId")
    .skip((page - 1) * limit)
    .limit(limit);

  res.status(200).json({
    page,
    limit,
    orders,
  });

});

// GET BY ID
export const getOrderById = asyncHandler(async (req: Request, res: Response) => {

  const order = await Order.findById(req.params.id)
    .populate("customerId")
    .populate("employeeId");

  if (!order) {
    throw new AppError("Order not found", 404);
  }

  res.status(200).json(order);

});

// UPDATE
export const updateOrder = asyncHandler(async (req: Request, res: Response) => {

  const order = await Order.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
      new: true,
      runValidators: true,
    }
  )
    .populate("customerId")
    .populate("employeeId");

  if (!order) {
    throw new AppError("Order not found", 404);
  }

  res.status(200).json(order);

});

// DELETE
export const deleteOrder = asyncHandler(async (req: Request, res: Response) => {

  const order = await Order.findByIdAndDelete(req.params.id);

  if (!order) {
    throw new AppError("Order not found", 404);
  }

  res.status(200).json({
    message: "Order deleted successfully",
  });

});