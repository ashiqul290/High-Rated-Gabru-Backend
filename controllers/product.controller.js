const { default: slugify } = require("slugify");
const { asyncHandler } = require("../utils/asyncHeandler");
const productModel = require("../model/product.model");
const { apiResponse } = require("../utils/apiResponse");
const path = require("path");
const fs = require("fs");
const categoryModel = require("../model/category.model");
const { default: mongoose } = require("mongoose");

exports.addProductController = asyncHandler(async (req, res) => {
  let { category, title, description } = req.body;
  let { filename } = req.file;
  let image = `${process.env.SERVER_URL}/${filename}`;

  if (!mongoose.Types.ObjectId.isValid(category)) {
    return res.status(400).json({ message: "Invalid category ID" });
  }
  let slug = slugify(title, {
    replacement: "-", // replace spaces with replacement character, defaults to `-`
    remove: undefined, // remove characters that match regex, defaults to `undefined`
    lower: true, // convert to lower case, defaults to `false`
    trim: true, // trim leading and trailing replacement chars, defaults to `true`
  });

  let product = new productModel({
    title,
    image,
    category,
    description,
    slug,
  });
  await product.save();

  await categoryModel.findOneAndUpdate(
    { _id: category },
    { $push: { subproduct: product._id } },
    { new: true },
  );

  apiResponse(res, 201, "category created", product);
});

exports.allProductController = asyncHandler(async (req, res) => {
  let allproduct = await productModel.find({}).populate("category");
  apiResponse(res, 200, "all product", allproduct);
});

exports.updateProductController = asyncHandler(async (req, res) => {
  let { id } = req.params;
  let { category, title, description } = req.body;
  let { filename } = req.file;
  let slug = slugify(title, {
    replacement: "-", // replace spaces with replacement character, defaults to `-`
    remove: undefined, // remove characters that match regex, defaults to `undefined`
    lower: true, // convert to lower case, defaults to `false`
    trim: true, // trim leading and trailing replacement chars, defaults to `true`
  });
  if (req.file) {
    let product = await productModel.findOne({ _id: id });

    let filepath = product.image.split("/");
    let imagepath = filepath[filepath.length - 1];
    let oldpath = path.join(__dirname, "../uploads");
    fs.unlink(`${oldpath}/${imagepath}`, async (err) => {
      if (err) {
        apiResponse(res, 500, err.message);
      } else {
        let image = `${process.env.SERVER_URL}/${filename}`;
        product.image = image;
        await product.save();
      }
    });
  }
  let update = await productModel.findOneAndUpdate(
    { _id: id },
    { category, title, description, slug },
    { new: true },
  );
  // await categoryModel.findOneAndUpdate(
  //   { _id: category },
  //   { $push: { subproduct: update._id } },
  //   { new: true },
  // );
  apiResponse(res, 200, "product updated", update);
});

exports.deleteproductController = asyncHandler(async (req, res) => {
  let { id } = req.params;
  let product = await productModel.findOne({ _id: id });
  console.log(product.category);
  console.log(product._id);
  let filepath = product.image.split("/");
  let imagepath = filepath[filepath.length - 1];
  let oldpath = path.join(__dirname, "../uploads");
  fs.unlink(`${oldpath}/${imagepath}`, async (err) => {
    if (err) {
      apiResponse(res, 500, err.message);
    } else {
      await productModel.findOneAndDelete({ _id: id });

      await categoryModel.findOneAndUpdate(
        { _id: product.category },
        { $pull: { subproduct: product._id } },
        { new: true },
      );
      apiResponse(res, 200, "product delete successfully");
    }
  });
});

exports.singleProductController = asyncHandler(async (req, res) => {
  let { slug } = req.params;
  let singleproduct = await productModel.findOne({ slug });
  if (singleproduct) {
    apiResponse(res, 200, "single product fetched successfully", singleproduct);
  } else {
    apiResponse(res, 500, "single product not found");
  }
});
