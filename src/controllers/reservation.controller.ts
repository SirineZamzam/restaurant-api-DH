import { Request, Response } from "express";
import Reservation from "../models/Reservation";
import { AppError } from "../errors/AppError";
import { asyncHandler } from "../utils/asyncHandler";

// CREATE
export const createReservation = asyncHandler(async (req: Request, res: Response) => {

  const { customerId, reservation_date, guests } = req.body;

  const reservation = await Reservation.create({
    customerId,
    reservation_date,
    guests,
  });

  res.status(201).json(reservation);

});

// GET ALL
export const getReservations = asyncHandler(async (req: Request, res: Response) => {

  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;

  const reservations = await Reservation.find()
    .populate("customerId")
    .skip((page - 1) * limit)
    .limit(limit);

  res.status(200).json({
    page,
    limit,
    reservations,
  });

});

// GET BY ID
export const getReservationById = asyncHandler(async (req: Request, res: Response) => {

  const reservation = await Reservation.findById(req.params.id)
    .populate("customerId");

  if (!reservation) {
    throw new AppError("Reservation not found", 404);
  }

  res.status(200).json(reservation);

});

// UPDATE
export const updateReservation = asyncHandler(async (req: Request, res: Response) => {

  const reservation = await Reservation.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
      new: true,
      runValidators: true,
    }
  ).populate("customerId");

  if (!reservation) {
    throw new AppError("Reservation not found", 404);
  }

  res.status(200).json(reservation);

});

// DELETE
export const deleteReservation = asyncHandler(async (req: Request, res: Response) => {

  const reservation = await Reservation.findByIdAndDelete(req.params.id);

  if (!reservation) {
    throw new AppError("Reservation not found", 404);
  }

  res.status(200).json({
    message: "Reservation deleted successfully",
  });

});