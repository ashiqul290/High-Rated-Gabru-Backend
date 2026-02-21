const express = require("express");
const upload = require("../../utils/uploads");
const { isAuthoraize } = require("../../middleware/isAuthoraize");
const { isAdmin } = require("../../middleware/isAdmin");
const {
  addCategoryController,
  allCategoryController,
  updateCategoryController,
  deleteCategoryController,
  singleCategoryController,
} = require("../../controllers/category.controller");
let category = express.Router();

// http://localhost:5100/api/v1/api/category/add-category
category.post(
  "/add-category",
//   isAuthoraize,
//   isAdmin("admin"),
  addCategoryController,
);
 
// http://localhost:5100/api/v1/api/category/all-category
category.get(
  "/all-category",
  allCategoryController,
);
 
// http://localhost:5100/api/v1/api/category/update-category
category.patch(
  "/update-category/:id",
//   isAuthoraize,
//   isAdmin("admin"),
  updateCategoryController,
);
// http://localhost:5100/api/v1/api/category/delete-category
category.delete(
  "/delete-category/:id",
//   isAuthoraize,
//   isAdmin("admin"),
 deleteCategoryController,
);
 
// http://localhost:5100/api/v1/api/category/delete-category
category.get(
  "/single-category/:slug",
//   isAuthoraize,
//   isAdmin("admin"),
 singleCategoryController,
);
 

module.exports = category;
