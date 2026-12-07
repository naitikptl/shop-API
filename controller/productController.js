const Products = require("../modele/product");

async function getAllProducts(req, res) {
  try {
    const result = await Products.getProducts();
    return res.json({
      success: true,
      products: result,
    });
  } catch (error) {
    return res.status(404).json({
      message: "internal error",
      error: error,
    });
  }
}

async function getProductById(req, res) {
  const productId = req.params.id;

  try {
    const products = await Products.getProductById(productId);
    return res.status(200).json({
      success: true,
      products: products[0],
    });
  } catch (error) {
    return res.status(404).json({
      message: "internal error",
      error: error,
    });
  }
}

async function getProductByCategory(req, res) {
  const categories = req.query["categories[]"];
  console.log(categories);
  if (!categories) {
    console.log("category is empty");
  }
  try {
    const result = await Products.getProductByCategories(categories);
    return res.json({
      success: true,
      products: result,
    });
  } catch (error) {
    return res.status(404).json({
      message: "internal error",
      success: false,
    });
  }
}
module.exports = {
  getAllProducts,
  getProductById,
  getProductByCategory,
};
