import { Schema, model } from "mongoose";

const employeeSchema = new Schema({

  name: {
    type: String,
    required: true,
    trim: true,
  },

  role: {
    type: String,
    required: true,
    trim: true,
  },

  salary: {
    type: Number,
    required: true,
    min: 0,
  },

});

export default model("Employee", employeeSchema);