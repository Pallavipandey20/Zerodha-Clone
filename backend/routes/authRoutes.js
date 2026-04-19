// const express = require("express");
// const router = express.Router();
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");
// const { UserModel } = require("../model/UserModel");

// // Signup
// router.post("/signup", async (req, res) => {
//   const { name, email, phone, password } = req.body;

//   try {
//     const hashed = await bcrypt.hash(password, 10);

//     const user = new UserModel({ name, email, phone, password: hashed });
//     await user.save();

//     res.json({ msg: "User registered" });
//   } catch (err) {
//     res.status(400).json({ msg: "User already exists" });
//   }
// });

// // Login
// router.post("/login", async (req, res) => {
//   const { email, password } = req.body;

//   const user = await User.findOne({ email });
//   if (!user) return res.status(400).json({ msg: "User not found" });

//   const isMatch = await bcrypt.compare(password, user.password);
//   if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

//   const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
//     expiresIn: "1d",
//   });

//   res.json({ token });
// });

// module.exports = router;

const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { UserModel } = require("../model/UserModel");

// ================= SIGNUP =================
router.post("/signup", async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    // check user already exists
    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ msg: "User already exists ❌" });
    }

    // hash password
    const hashed = await bcrypt.hash(password, 10);

    // save user
    const user = new UserModel({
      name,
      email,
      phone,
      password: hashed,
    });

    await user.save();

    res.json({ msg: "User registered ✅" });
  } catch (err) {
    console.log("Signup error:", err);
    res.status(500).json({ msg: "Server error ❌" });
  }
});

// ================= LOGIN =================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log("Login attempt:", email);

    // ✅ FIX HERE (UserModel instead of User)
    const user = await UserModel.findOne({ email });

    if (!user) {
      return res.status(400).json({ msg: "User not found ❌" });
    }

    // compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ msg: "Invalid credentials ❌" });
    }

    // create token
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || "secretkey",
      { expiresIn: "1d" },
    );

    res.json({
      msg: "Login success ✅",
      token,
    });
  } catch (err) {
    console.log("Login error:", err);
    res.status(500).json({ msg: "Server error ❌" });
  }
});

module.exports = router;
