const express = require("express");
const categoryController = require("../controller/categoryController");
const router = express.Router();

router.get("/category", categoryController.getMainCategory);
module.exports = router;
