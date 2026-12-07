const Category = require("../modele/category");

async function getMainCategory(req, res) {
  try {
    const categories = await Category.getMainCategories();
    return res.json({
      success: true,
      category: categories,
    });
  } catch (error) {
    return res.status(404).json({
      message: "internal error",
      error,
    });
  }
}



module.exports = {
  getMainCategory,
};
