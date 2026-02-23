const express = require("express");
const {
  addProductController,
  allProductController,
  updateProductController,
  deleteproductController,
  singleProductController,
} = require("../../controllers/product.controller");
const upload = require("../../utils/uploads");
let product = express.Router();

product.post("/add-product", upload.single("image"), addProductController);

product.get("/all-product", allProductController);

product.patch(
  "/update-product/:id",
  upload.single("image"),
  updateProductController,
);

product.delete("/delete-product/:id", deleteproductController);

product.get("/single-product/:slug", singleProductController);

module.exports = product;
