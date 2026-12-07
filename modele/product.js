const db = require("../config/db");

async function queryDatebase(sql, values) {
  try {
    const [result] = await db.query(sql, values);
    return result;
  } catch (error) {
    throw error;
  }
}

async function getProducts() {
  console.log("product requesst come");
  try {
    const sql = `SELECT * FROM products`;

    const result = await queryDatebase(sql);
    return result;
  } catch (error) {
    throw error;
  }
}

async function getProductById(product_id) {
  console.log("product request come for with id ", product_id);
  try {
    const sql = `SELECT * FROM products WHERE product_id=?`;
    const values = [product_id];

    const result = await queryDatebase(sql, values);

    return result;
  } catch (error) {
    console.error("product query error ", error);
    throw error;
  }
}

async function getProductByCategories(category_id) {
  try {
    const sql = `SELECT * FROM products WHERE category_id IN (?)`;
    const values = [category_id];

    const result = await queryDatebase(sql, values);

    return result;
  } catch (error) {
    console.error("product query error ", error);
    throw error;
  }
}

module.exports = {
  getProducts,
  getProductById,
  getProductByCategories,
};
