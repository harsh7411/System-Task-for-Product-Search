const express = require("express");
const { searchProduct } = require("../controller/productController.js");
const router = express.Router();

router.get("/search", searchProduct);

module.exports = router;