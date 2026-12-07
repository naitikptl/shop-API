const express = require("express");

const router = express.Router();

const userController = require("../controller/userController");
const verifyToken = require("../middleware/auth");

// auth routes

router.post("/register", userController.registerUser);
router.post("/login", userController.userLogin);
router.get("/auth/logout", verifyToken, userController.logoutUser);
router.get("/auth", verifyToken, userController.isLoggedIn);

//user profile routes

router.get("/profile", verifyToken, userController.getUserProfile);
router.post("/profile/update", verifyToken, userController.updateUser);
router.get("/address", verifyToken, userController.getUserAddress);
router.post("/address/update", verifyToken, userController.addUserAddress);

module.exports = router;
