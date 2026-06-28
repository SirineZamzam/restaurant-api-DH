import { Router } from "express";
import {
  createCustomer,
  getCustomers,
  getCustomerById,
  updateCustomer,
  deleteCustomer,
} from "../controllers/customer.controller";
import { createCustomerValidation } from "../validators/customer.validator";
import { validate } from "../middlewares/validate";

const router = Router();

router.post("/", createCustomerValidation, validate, createCustomer);
router.get("/", getCustomers);
router.get("/:id", getCustomerById);
router.put("/:id", updateCustomer);
router.delete("/:id", deleteCustomer);
export default router;