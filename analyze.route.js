const express = require("express");
const router = express.Router();
const multer = require("multer");
const controller = require("../controllers/analyze.controller");

// ตั้งที่เก็บรูป
const upload = multer({ dest: "uploads/" });

// มือถือเรียก API นี้
router.post("/", upload.single("image"), controller.analyze);

module.exports = router;
