const express = require("express");
const categoryController = require("../controller/categoryController");
const router = express.Router();

router.get("/category/main", categoryController.getMainCategory);
module.exports = router;
