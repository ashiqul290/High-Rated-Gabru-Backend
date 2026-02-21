const { default: mongoose } = require("mongoose");
const { asyncHandler } = require("../utils/asyncHeandler");
const userModel = require("../model/user.model");
const { apiResponse } = require("../utils/apiResponse");
const { validEmailCheker } = require("../helpers/validEmailCheker");
const bcrypt = require('bcrypt');


exports.signupController = asyncHandler(async (req, res) => {
  let { name, email, password, confirmpassword } = req.body;
   const hash = await bcrypt.hash(password, 12);
  let user = new userModel({
    name,
    email,
    password : hash,
    confirmpassword : hash,
  });
  
  await user.save();
  apiResponse(res,201,'accout created',user)
});

exports.loginController = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!validEmailCheker(email)) {
    return apiResponse(res, 400, "Invalid email address");
  }

  const existingUser = await userModel.findOne({ email });
  if (!existingUser) {
    return apiResponse(res, 404, "Invalid credential");
  }

  const isMatch = await bcrypt.compare(password, existingUser.password);
  if (!isMatch) {
    return apiResponse(res, 401, "Invalid credential");
  }

  const user = {
    _id: existingUser._id,
    name: existingUser.name,
    email: existingUser.email,
    role: existingUser.role,
    login: true
  };

 req.session.user = user;

 req.session.cookie.maxAge = existingUser.role === "admin"
      ? 20 * 60 * 1000
      : 7 * 24 * 60 * 60 * 1000;

   req.session.save();
  apiResponse(res, 200, "Login successfully", user );
});


