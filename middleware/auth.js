const jwt = require("jsonwebtoken");
function verifyToken(req, res, next) {
  const token = req.cookies.accessToken;
  try {
    if (!token) {
      return res.status(401).json({
        massage: "token is  missing ",
      });
    } else {
      const encoded = jwt.verify(token, process.env.JWT_SECRET);

      res.user = encoded;
      next();
    }
  } catch (error) {
    // return res.status(401).json({
    //   massage: "invalid token",
    // });

    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        message: "Your session has expired. Please login again.",
      });
    }
    if (error.name === "JsonWebTokenError") {
      return res.status(402).json({
        message: "token is expired ",
        success: false,
      });
    }
    return res.status(500).json({
      message: "auth failed",
      success: false,
    });
  }
}
module.exports = verifyToken;
