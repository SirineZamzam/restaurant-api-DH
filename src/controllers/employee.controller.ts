import { Request, Response } from "express";
import Employee from "../models/Employee";
import { AppError } from "../errors/AppError";
import { asyncHandler } from "../utils/asyncHandler";

// CREATE
export const createEmployee = asyncHandler(async (
  req: Request,
  res: Response
) => {

  const { name, role, salary } = req.body;

  const employee = await Employee.create({
    name,
    role,
    salary,
  });

  res.status(201).json(employee);

});

// GET ALL
export const getEmployees = asyncHandler(async (
  req: Request,
  res: Response
) => {

  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;

  const skip = (page - 1) * limit;

  const employees = await Employee.find()
    .skip(skip)
    .limit(limit);

  res.status(200).json({
    page,
    limit,
    employees,
  });

});

// GET BY ID
export const getEmployeeById = asyncHandler(async (
  req: Request,
  res: Response
) => {

  const { id } = req.params;

  const employee = await Employee.findById(id);

  if (!employee) {
    throw new AppError("Employee not found", 404);
  }

  res.status(200).json(employee);

});

// UPDATE
export const updateEmployee = asyncHandler(async (
  req: Request,
  res: Response
) => {

  const { id } = req.params;
  const { name, role, salary } = req.body;

  const employee = await Employee.findByIdAndUpdate(
    id,
    {
      name,
      role,
      salary,
    },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!employee) {
    throw new AppError("Employee not found", 404);
  }

  res.status(200).json(employee);

});

// DELETE
export const deleteEmployee = asyncHandler(async (
  req: Request,
  res: Response
) => {

  const { id } = req.params;

  const employee = await Employee.findByIdAndDelete(id);

  if (!employee) {
    throw new AppError("Employee not found", 404);
  }

  res.status(200).json({
    message: "Employee deleted successfully",
  });

});