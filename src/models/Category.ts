import { Schema, model } from "mongoose";

const categorySchema = new Schema({

    category_name: {
        type: String,
        required: true,
        trim: true,
    },

});

export default model("Category", categorySchema);