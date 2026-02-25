const categoryModel = require("../model/category.model");
const { apiResponse } = require("../utils/apiResponse");
const { asyncHandler } = require("../utils/asyncHeandler");
const slugify = require("slugify");

exports.addCategoryController = asyncHandler(async (req, res) => {
  let { name } = req.body;

  let slug = slugify(name, {
    replacement: "-", // replace spaces with replacement character, defaults to `-`
    remove: undefined, // remove characters that match regex, defaults to `undefined`
    lower: true, // convert to lower case, defaults to `false`
    trim: true, // trim leading and trailing replacement chars, defaults to `true`
  });

  let category = new categoryModel({
    name,
    slug,
  });
  await category.save();
  apiResponse(res, 201, "category created", category);
});
exports.allCategoryController = asyncHandler(async (req, res) => {
  let allcategory = await categoryModel.find({}).populate('subproduct')
  apiResponse(res, 200, "all category", allcategory);
});
exports.updateCategoryController = asyncHandler(async (req, res) => {
  let { id } = req.params;
  let { name } = req.body;

  let slug = slugify(name, {
    replacement: "-", // replace spaces with replacement character, defaults to `-`
    remove: undefined, // remove characters that match regex, defaults to `undefined`
    lower: true, // convert to lower case, defaults to `false`
    trim: true, // trim leading and trailing replacement chars, defaults to `true`
  });
  let update = await categoryModel.findOneAndUpdate(
    { _id: id },
    { name , slug },
    { new: true },
  );
  apiResponse(res, 200, "category updated", update);
});
exports.deleteCategoryController = asyncHandler(async (req, res) => {
  let { id } = req.params;
  let category = await categoryModel.findOne({ _id: id });

  await categoryModel.findOneAndDelete({ _id: id });
  
  apiResponse(res, 200, "category delete successfully" );
});

exports.singleCategoryController = asyncHandler(async (req, res) => {
  let { slug } = req.params;
  let singlecategory = await categoryModel.findOne({ slug });
  if (singlecategory) {
    apiResponse(
      res,
      200,
      "single category fetched successfully",
      singlecategory,
    );
  } else {
    apiResponse(res, 500, "single category not found");
  }
});
