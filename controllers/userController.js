const jwt = require("jsonwebtoken");
const User = require("../models/userModel.js");

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

// ✅ REGISTER USER
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: "User already exists" });

    const user = await User.create({ name, email, password });
    const token = generateToken(user._id);

    // ✅ Send token in JSON, not cookie
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token, // <--- send token to frontend
    });
  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ LOGIN USER
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (user && (await user.matchPassword(password))) {
    const token = generateToken(user._id);

    // ✅ Return token in response (not just cookie)
    res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token, // <--- send token to frontend
    });
  } else {
    res.status(401).json({ message: "Invalid credentials" });
  }
};


module.exports = { registerUser, loginUser };
