import { Router } from "express";

import {
  createMenuItem,
  getMenuItems,
  getMenuItemById,
  updateMenuItem,
  deleteMenuItem,
} from "../controllers/menuItem.controller";

import { createMenuItemValidation } from "../validators/menuItem.validator";
import { validate } from "../middlewares/validate";

const router = Router();

router.post("/", createMenuItemValidation, validate, createMenuItem);

router.get("/", getMenuItems);

router.get("/:id", getMenuItemById);

router.put("/:id", updateMenuItem);

router.delete("/:id", deleteMenuItem);

export default router;