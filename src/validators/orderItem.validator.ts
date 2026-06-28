import { body } from "express-validator";

export const createOrderItemValidation = [

  body("orderId")
    .notEmpty()
    .withMessage("Order ID is required")
    .isMongoId()
    .withMessage("Invalid Order ID"),

  body("menuItemId")
    .notEmpty()
    .withMessage("Menu Item ID is required")
    .isMongoId()
    .withMessage("Invalid Menu Item ID"),

  body("quantity")
    .notEmpty()
    .withMessage("Quantity is required")
    .isInt({ min: 1 })
    .withMessage("Quantity must be at least 1"),

];