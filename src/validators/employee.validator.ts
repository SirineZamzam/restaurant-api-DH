import { body } from "express-validator";

export const createEmployeeValidation = [

  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required"),

  body("role")
    .trim()
    .notEmpty()
    .withMessage("Role is required"),

  body("salary")
    .notEmpty()
    .withMessage("Salary is required")
    .isNumeric()
    .withMessage("Salary must be a number")
    .isFloat({ min: 0 })
    .withMessage("Salary must be greater than or equal to 0"),

];