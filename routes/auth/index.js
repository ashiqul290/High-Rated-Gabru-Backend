const express = require('express')
const { signupController, loginController } = require('../../controllers/signup.controller')
let auth = express.Router()

// http://localhost:5100/api/v1/auth/signup
auth.post('/signup',signupController)

// http://localhost:5100/api/v1/auth/login
auth.post('/login',loginController)

module.exports = auth 