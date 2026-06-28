import { Router } from "express";

import {
    createCategory,
    getCategories,
    getCategoryById,
    updateCategory,
    deleteCategory,
} from "../controllers/category.controller";

import { createCategoryValidation } from "../validators/category.validator";
import { validate } from "../middlewares/validate";

const router = Router();

router.post("/", createCategoryValidation, validate, createCategory);

router.get("/", getCategories);

router.get("/:id", getCategoryById);

router.put("/:id", updateCategory);

router.delete("/:id", deleteCategory);

export default router;