import { Schema, model } from "mongoose";

const orderSchema = new Schema({

  customerId: {
    type: Schema.Types.ObjectId,
    ref: "Customer",
    required: true,
  },

  employeeId: {
    type: Schema.Types.ObjectId,
    ref: "Employee",
    required: true,
  },

  order_date: {
    type: Date,
    default: Date.now,
  },

  total_amount: {
    type: Number,
    required: true,
    min: 0,
  },

});

export default model("Order", orderSchema);