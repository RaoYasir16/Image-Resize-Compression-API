const path = require("path");
const fs = require("fs");
const { processImage } = require("../services/imageService");


const imageResize = async (req, res) => {
    try {
      if (!req.file) return res.status(400).json({ error: "No file uploaded" });
  
      const { width, height } = req.query; 

      const outputDir = "compressed";
      if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir);
  
      const outputPath = path.join(outputDir, `${Date.now()}-${req.file.originalname}`);
  
      const result = await processImage(req.file.path, outputPath, {
        width: width ? parseInt(width) : undefined,
        height: height ? parseInt(height) : undefined,
        quality: 100,
        format: "jpeg",
      });
  
      res.json({
        success: true,
        message: "Image resized successfully",
        downloadUrl: `/images/download/${path.basename(result.file)}`,
      });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  module.exports = {imageResize}