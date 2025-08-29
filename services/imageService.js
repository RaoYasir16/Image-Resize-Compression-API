const sharp = require("sharp");
const fs = require("fs");

async function processImage(inputPath, outputPath, options = {}) {
  try {
    const { width, height, quality = 100, format = "jpeg" } = options;

    
    let transformer = sharp(inputPath);

    if (width && !height) {
      transformer = transformer.resize({ width }); 
    } else if (!width && height) {
      transformer = transformer.resize({ height }); 
    } else if (width && height) {
      transformer = transformer.resize({ width, height }); 
    }

    await transformer[format]({ quality }).toFile(outputPath);

    fs.unlinkSync(inputPath);

    return { success: true, file: outputPath };
  } catch (error) {
    console.error("Image processing error:", error);
    throw new Error("Failed to process image");
  }
}

module.exports = { processImage };
