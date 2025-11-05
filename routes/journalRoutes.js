const express = require("express");
const multer = require ("multer");
const protect = require ("../middleware/authMiddleware.js");
let { createTextEntry, createVoiceEntry, getUserEntries,getAll } =require ("../controllers/journalController.js");

const router = express.Router();
const upload = multer({
  dest: "uploads/",
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB
});

router.post("/text", protect, createTextEntry);
router.post("/voice", protect, upload.single("audio"), createVoiceEntry);
router.get("/user", protect, getUserEntries);
router.get("/all",  getAll);

module.exports= router;
