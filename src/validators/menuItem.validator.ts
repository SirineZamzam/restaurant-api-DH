import { body } from "express-validator";

export const createMenuItemValidation = [

  body("item_name")
    .trim()
    .notEmpty()
    .withMessage("Item name is required"),

  body("price")
    .notEmpty()
    .withMessage("Price is required")
    .isFloat({ min: 0 })
    .withMessage("Price must be greater than or equal to 0"),

  body("categoryId")
    .notEmpty()
    .withMessage("Category ID is required")
    .isMongoId()
    .withMessage("Invalid Category ID"),

];