const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      required: [true, "name is required"],
    },
   subproduct: [
        {
          type: mongoose.Types.ObjectId,
          ref: "Product",
        },
      ],
      
    slug: {
      type: String,
        trim: true,
    }
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Category", categorySchema);
