const jwt = require("jsonwebtoken");
require("dotenv").config();

async function generateToken(userId) {
  const token = await jwt.sign(
    {
      userId: userId,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    },
  );

  return token;
}

module.exports = {
  generateToken,
};
