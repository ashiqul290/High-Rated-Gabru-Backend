const express = require('express')
const category = require('./category')
const product = require('./product')
let api = express.Router()


// http://localhost:5100/api/v1/api/category
api.use('/category' ,category)

api.use("/product", product)

module.exports = api