const User = require("../modele/user");
const db = require("../config/db");
const bcrypt = require("bcryptjs");
const { generateToken } = require("../utile/tokenGenerator");
const { json } = require("express");

async function registerUser(req, res) {
  const { name, email, password } = req.body;
  try {
    const user = await User.getUserByEmail(email);

    if (user) {
      return res.status(401).json({ massage: "email already used " });
    } else {
      const hashedPassword = await bcrypt.hash(password, 10);

      const userId = await User.insertUser(name, email, hashedPassword);

      const token = await generateToken(userId);

      res.cookie("accessToken", token, {
        httpOnly: true,
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });
      return res.json({
        userId: userId,
        massage: "user register",
        token: token,
      });
    }
  } catch (error) {
    console.error("Error registering user:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
}

async function userLogin(req, res) {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      return res.status(402).json({ massage: "email and password is empty " });
    }
    const user = await User.getUserByEmail(email);
    if (!user) {
      return res.status(402).json({ massage: "user not found" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        massage: "user password id invaild ",
      });
    } else {
      const token = await generateToken(user.id);

      res.cookie("accessToken", token, {
        httpOnly: true,
        secure: false,
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });

      return res.json({
        userId: user.id,
        success: true,
        massage: "user logged in successful , cookie created ",
        token: token,
      });
    }
  } catch (error) {
    return res.status(500).json({
      massage: "internal error",
    });
  }
}

async function isLoggedIn(req, res) {
  return res.json({
    userId: res.user.userId,
  });
}

async function logoutUser(req, res) {
  res.clearCookie("accessToken", {
    httpOnly: true,
    secure: false,
  });
  return res.json({
    message: "user logged out ",
    success: true,
  });
}
async function getUserProfile(req, res) {
  const userId = res.user.userId;

  try {
    const user = await User.getUserById(userId);
    if (!user) {
      return res.status(402).json({ massage: "user not found" });
    }
    return res.json({
      name: user.name,
      email: user.email,
      phone: user.phone,
    });
  } catch (error) {
    return res.status(402).json({
      error: error,
      massage: "internal error",
    });
  }
}

async function updateUser(req, res) {
  const user = res.user.userId;
  const { name, email, phone } = req.body;
  console.log(name, email, phone);

  try {
    const updatedData = User.upDateUser(name, email, phone, user);
    return res.json({
      massage: "user profile updated",
    });
  } catch (error) {
    return res.status(402).json({
      error: error,
      massage: "internal error ",
    });
  }
}

async function getUserAddress(req, res) {
  const userId = res.user.userId;
  console.log("user id come", userId);
  try {
    const result = await User.getUserAddress(userId);
    return res.json({
      address: result,
    });
  } catch (error) {
    return res.status(303).json({
      message: "internal error ",
    });
  }
}

async function addUserAddress(req, res) {
  const userId = res.user.userId;

  const {
    full_name,
    phone,
    address_line1,
    address_line2,
    city,
    state,
    pincode,
    country,
  } = req.body;

  const result = await User.getUserAddress(userId);

  if (result) {
    try {
      const result = await User.upDateUserAddress(
        userId,
        full_name,
        phone,
        address_line1,
        address_line2,
        city,
        state,
        pincode,
        country,
      );

      return res.status(200).json({
        success: true,
        address: result,
      });
    } catch (error) {
      return res.status(400).json({
        message: "internal error ",
      });
    }
  } else {
    try {
      const result = await User.insertUserAddress(
        userId,
        full_name,
        phone,
        address_line1,
        address_line2,
        city,
        state,
        pincode,
        country,
      );
      return res.status(200).json({
        message: "address saved",
      });
    } catch (error) {
      return res.status(400).json({
        message: "internal error ",
      });
    }
  }
}

module.exports = {
  registerUser,
  userLogin,
  getUserProfile,
  updateUser,
  getUserAddress,
  addUserAddress,
  logoutUser,
  isLoggedIn,
};
