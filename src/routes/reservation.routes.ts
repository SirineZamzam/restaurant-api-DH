import { Router } from "express";
import {
  createReservation,
  getReservations,
  getReservationById,
  updateReservation,
  deleteReservation,
} from "../controllers/reservation.controller";

import { createReservationValidation } from "../validators/reservation.validator";
import { validate } from "../middlewares/validate";

const router = Router();

router.post("/", createReservationValidation, validate, createReservation);

router.get("/", getReservations);
router.get("/:id", getReservationById);
router.put("/:id", updateReservation);
router.delete("/:id", deleteReservation);

export default router;