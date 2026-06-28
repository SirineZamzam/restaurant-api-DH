import { Router } from "express";

import {
  createOrder,
  getOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
} from "../controllers/order.controller";

import { createOrderValidation } from "../validators/order.validator";
import { validate } from "../middlewares/validate";

const router = Router();

router.post("/", createOrderValidation, validate, createOrder);

router.get("/", getOrders);

router.get("/:id", getOrderById);

router.put("/:id", updateOrder);

router.delete("/:id", deleteOrder);

export default router;