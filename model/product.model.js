const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    category: {
      type: mongoose.Types.ObjectId,
      required: [true, "category is required"],
    },
    title: {
      type: String,
      trim: true,
      required: [true, "title is required"],
    },
    image: {
      type: String,
      required: [true, "image is required"],
    },
    description: {
      type: String,
      required: [true, "description is required"],
    },
    slug: {
      type: String,
        trim: true,
    }
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Product", productSchema);
