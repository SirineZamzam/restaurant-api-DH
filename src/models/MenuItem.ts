import { Schema, model } from "mongoose";

const menuItemSchema = new Schema({

  item_name: {
    type: String,
    required: true,
    trim: true,
  },

  price: {
    type: Number,
    required: true,
    min: 0,
  },

  categoryId: {
    type: Schema.Types.ObjectId,
    ref: "Category",
    required: true,
  },

});

export default model("MenuItem", menuItemSchema);