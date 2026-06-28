import { body } from "express-validator";

export const createCustomerValidation = [

  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required"),

  body("phone")
    .trim()
    .notEmpty()
    .withMessage("Phone is required")
    .isLength({ min: 8, max: 8 })
    .withMessage("Phone must be 8 digits")
    .isNumeric()
    .withMessage("Phone must contain only numbers"),

];