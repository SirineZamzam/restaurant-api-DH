import { Request, Response } from "express";
import Category from "../models/Category";
import { AppError } from "../errors/AppError";
import { asyncHandler } from "../utils/asyncHandler";

// CREATE
export const createCategory = asyncHandler(async (
  req: Request,
  res: Response
) => {

  const { category_name } = req.body;

  const category = await Category.create({
    category_name,
  });

  res.status(201).json(category);

});

// GET ALL
export const getCategories = asyncHandler(async (
  req: Request,
  res: Response
) => {

  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;

  const skip = (page - 1) * limit;

  const categories = await Category.find()
    .skip(skip)
    .limit(limit);

  res.status(200).json({
    page,
    limit,
    categories,
  });

});

// GET BY ID
export const getCategoryById = asyncHandler(async (
  req: Request,
  res: Response
) => {

  const { id } = req.params;

  const category = await Category.findById(id);

  if (!category) {
    throw new AppError("Category not found", 404);
  }

  res.status(200).json(category);

});

// UPDATE
export const updateCategory = asyncHandler(async (
  req: Request,
  res: Response
) => {

  const { id } = req.params;
  const { category_name } = req.body;

  const category = await Category.findByIdAndUpdate(
    id,
    {
      category_name,
    },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!category) {
    throw new AppError("Category not found", 404);
  }

  res.status(200).json(category);

});

// DELETE
export const deleteCategory = asyncHandler(async (
  req: Request,
  res: Response
) => {

  const { id } = req.params;

  const category = await Category.findByIdAndDelete(id);

  if (!category) {
    throw new AppError("Category not found", 404);
  }

  res.status(200).json({
    message: "Category deleted successfully",
  });

});