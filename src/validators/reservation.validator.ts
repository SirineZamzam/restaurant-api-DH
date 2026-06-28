import { body } from "express-validator";

export const createReservationValidation = [

  body("customerId")
    .notEmpty()
    .withMessage("Customer ID is required")
    .isMongoId()
    .withMessage("Invalid Customer ID"),

  body("reservation_date")
    .notEmpty()
    .withMessage("Reservation date is required")
    .isISO8601()
    .withMessage("Invalid date format"),

  body("guests")
    .notEmpty()
    .withMessage("Guests is required")
    .isInt({ min: 1 })
    .withMessage("Guests must be at least 1"),

];