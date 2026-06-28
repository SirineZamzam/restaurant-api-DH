import { Router } from "express";

import {
  createEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
} from "../controllers/employee.controller";

import { createEmployeeValidation } from "../validators/employee.validator";
import { validate } from "../middlewares/validate";

const router = Router();

router.post("/", createEmployeeValidation, validate, createEmployee);

router.get("/", getEmployees);

router.get("/:id", getEmployeeById);

router.put("/:id", updateEmployee);

router.delete("/:id", deleteEmployee);

export default router;