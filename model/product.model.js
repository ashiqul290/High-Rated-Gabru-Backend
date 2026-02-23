const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    category: [{
      type: mongoose.Types.ObjectId,
      ref: "Category",
    }],
    title: {
      type: String,
      trim: true,
      required: [true, "title is required"],
    },
    image: {
      type: String,
    },
    description: {
      type: String,
    },
    slug: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Product", productSchema);
