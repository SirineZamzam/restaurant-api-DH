import { Request, Response } from "express";
import Customer from "../models/Customer";
import { AppError } from "../errors/AppError";
import { asyncHandler } from "../utils/asyncHandler";

// CREATE
export const createCustomer = asyncHandler(async (
  req: Request,
  res: Response
) => {

  const { name, phone } = req.body;

  const customer = await Customer.create({
    name,
    phone,
  });

  res.status(201).json(customer);

});

// GET ALL
export const getCustomers = asyncHandler(async (
  req: Request,
  res: Response
) => {

  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;

  const skip = (page - 1) * limit;

  const customers = await Customer.find()
    .skip(skip)
    .limit(limit);

  res.status(200).json({
    page,
    limit,
    customers,
  });

});

// GET BY ID
export const getCustomerById = asyncHandler(async (
  req: Request,
  res: Response
) => {

  const { id } = req.params;

  const customer = await Customer.findById(id);

  if (!customer) {
    throw new AppError("Customer not found", 404);
  }

  res.status(200).json(customer);

});

// UPDATE
export const updateCustomer = asyncHandler(async (
  req: Request,
  res: Response
) => {

  const { id } = req.params;
  const { name, phone } = req.body;

  const customer = await Customer.findByIdAndUpdate(
    id,
    {
      name,
      phone,
    },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!customer) {
    throw new AppError("Customer not found", 404);
  }

  res.status(200).json(customer);

});

// DELETE
export const deleteCustomer = asyncHandler(async (
  req: Request,
  res: Response
) => {

  const { id } = req.params;

  const customer = await Customer.findByIdAndDelete(id);

  if (!customer) {
    throw new AppError("Customer not found", 404);
  }

  res.status(200).json({
    message: "Customer deleted successfully",
  });

});