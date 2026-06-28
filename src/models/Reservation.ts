import { Schema, model } from "mongoose";

const reservationSchema = new Schema({

  customerId: {
    type: Schema.Types.ObjectId,
    ref: "Customer",
    required: true,
  },

  reservation_date: {
    type: Date,
    required: true,
  },

  guests: {
    type: Number,
    required: true,
    min: 1,
  },

});

export default model("Reservation", reservationSchema);