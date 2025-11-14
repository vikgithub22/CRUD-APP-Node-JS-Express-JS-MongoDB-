const express = require("express");
const Product = require("../models/products.model.js")
const router = express.Router();
const { getProducts, getProductWithID, updateProduct, updateProductWithID, deleteProductByID } = require("../controllers/product.controller.js");

router.get('/', getProducts)
router.get('/:id', getProductWithID)
router.post('./', updateProduct)
router.put('./:id', updateProductWithID)
router.delete('./:id', deleteProductByID)



module.exports = router


