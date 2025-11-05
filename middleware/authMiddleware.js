const jwt = require("jsonwebtoken");
const User = require("../models/userModel.js");

const protect = async (req, res, next) => {
  try {
    let token;

    // ✅ 1. First try getting token from Authorization header (localStorage method)
    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];
    }

    // ✅ 2. (Optional) Fallback for cookies (if you ever use them again)
    else if (req.cookies && req.cookies.token) {
      token = req.cookies.token;
    }

    // ✅ 3. If token not found, block access
    if (!token) {
      return res.status(401).json({ message: "Not authorized, token missing" });
    }

    // ✅ 4. Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select("-password");

    if (!req.user) {
      return res.status(401).json({ message: "User not found" });
    }

    next();
  } catch (error) {
    console.error("Auth error:", error.message);
    res.status(401).json({ message: "Invalid or expired token" });
  }
};

module.exports = protect;
