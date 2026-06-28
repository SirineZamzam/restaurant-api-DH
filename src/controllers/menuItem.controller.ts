import { Request, Response } from "express";
import MenuItem from "../models/MenuItem";
import { AppError } from "../errors/AppError";
import { asyncHandler } from "../utils/asyncHandler";

// CREATE
export const createMenuItem = asyncHandler(async (
  req: Request,
  res: Response
) => {

  const { item_name, price, categoryId } = req.body;

  const menuItem = await MenuItem.create({
    item_name,
    price,
    categoryId,
  });

  res.status(201).json(menuItem);

});

// GET ALL
export const getMenuItems = asyncHandler(async (
  req: Request,
  res: Response
) => {

  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;

  const skip = (page - 1) * limit;

  const menuItems = await MenuItem.find()
    .populate("categoryId")
    .skip(skip)
    .limit(limit);

  res.status(200).json({
    page,
    limit,
    menuItems,
  });

});

// GET BY ID
export const getMenuItemById = asyncHandler(async (
  req: Request,
  res: Response
) => {

  const { id } = req.params;

  const menuItem = await MenuItem.findById(id)
    .populate("categoryId");

  if (!menuItem) {
    throw new AppError("Menu item not found", 404);
  }

  res.status(200).json(menuItem);

});

// UPDATE
export const updateMenuItem = asyncHandler(async (
  req: Request,
  res: Response
) => {

  const { id } = req.params;
  const { item_name, price, categoryId } = req.body;

  const menuItem = await MenuItem.findByIdAndUpdate(
    id,
    {
      item_name,
      price,
      categoryId,
    },
    {
      new: true,
      runValidators: true,
    }
  ).populate("categoryId");

  if (!menuItem) {
    throw new AppError("Menu item not found", 404);
  }

  res.status(200).json(menuItem);

});

// DELETE
export const deleteMenuItem = asyncHandler(async (
  req: Request,
  res: Response
) => {

  const { id } = req.params;

  const menuItem = await MenuItem.findByIdAndDelete(id);

  if (!menuItem) {
    throw new AppError("Menu item not found", 404);
  }

  res.status(200).json({
    message: "Menu item deleted successfully",
  });

});