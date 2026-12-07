const express = require("express");

const productController = require("../controller/productController");

const router = express.Router();

router.get("/product", productController.getAllProducts);
router.get("/product/filter", productController.getProductByCategory);
router.get("/product/:id", productController.getProductById);

module.exports = router;
