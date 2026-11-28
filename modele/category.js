const db = require("../config/db");

async function queryDatabase(sql, params) {
  try {
    [result] = await db.query(sql, params);
    return result;
  } catch (error) {
    throw error;
  }
}

async function getCategories() {
  try {
    const sql = `SELECT * FROM categories`;
    const result = await queryDatabase(sql);

    return result;
  } catch (error) {
    throw error;
  }
}
async function getMainCategories() {
  console.log("request come ");
  try {
    const sql = `SELECT * FROM categories WHERE parent_id IS NULL`;
    const result = await queryDatabase(sql);

    return result;
  } catch (error) {
    throw error;
  }
}

module.exports = {
  queryDatabase,
  getCategories,
  getMainCategories,
};
