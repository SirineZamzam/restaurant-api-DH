import { Router } from "express";

import {
  createOrderItem,
  getOrderItems,
  getOrderItemById,
  updateOrderItem,
  deleteOrderItem,
} from "../controllers/orderItem.controller";

import { createOrderItemValidation } from "../validators/orderItem.validator";
import { validate } from "../middlewares/validate";

const router = Router();

router.post("/", createOrderItemValidation, validate, createOrderItem);

router.get("/", getOrderItems);

router.get("/:id", getOrderItemById);

router.put("/:id", updateOrderItem);

router.delete("/:id", deleteOrderItem);

export default router;