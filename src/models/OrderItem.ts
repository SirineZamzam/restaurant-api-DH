import { Schema, model } from "mongoose";

const orderItemSchema = new Schema({

  orderId: {
    type: Schema.Types.ObjectId,
    ref: "Order",
    required: true,
  },

  menuItemId: {
    type: Schema.Types.ObjectId,
    ref: "MenuItem",
    required: true,
  },

  quantity: {
    type: Number,
    required: true,
    min: 1,
  },

});

export default model("OrderItem", orderItemSchema);