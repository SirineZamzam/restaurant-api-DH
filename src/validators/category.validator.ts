import { body } from "express-validator";

export const createCategoryValidation = [

    body("category_name")
        .trim()
        .notEmpty()
        .withMessage("Category name is required"),

];