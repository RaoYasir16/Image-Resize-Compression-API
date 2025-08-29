const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const {imageResize} = require('../controllers/imageControllers')

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// Resize image
router.post("/upload", upload.single("image"), imageResize);

// Download route
router.get("/download/:filename", (req, res) => {
  const filePath = path.join("compressed", req.params.filename);

  if (fs.existsSync(filePath)) {
    res.download(filePath); 
  } else {
    res.status(404).json({ error: "File not found" });
  }
});

module.exports = router;
