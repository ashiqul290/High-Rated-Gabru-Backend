const express = require("express");
let product = express.Router();

product.post('/add-product', (req,res)=>{
    res.send('ADD Product')
})

module.exports = product;
