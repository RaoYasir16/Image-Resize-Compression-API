Image Resize & Compression API

A simple Node.js + Express backend module that allows users to upload an image, resize it (by width or height), compress it while maintaining quality, and download the optimized image.

🚀 Features

Upload image of any size.

Resize by width (auto height adjust).

Resize by height (auto width adjust).

Resize by both width & height (custom).

Compress image (default quality = 90).

Download optimized image via API.

Supports JPEG (default), can be extended for WebP/PNG.

Project Structure

project/
│── controllers/
│    └── imageController.js
│── services/
│    └── imageService.js
│── routes/
│    └── imageRoutes.js
│── uploads/          # Temporary upload storage
│── compressed/       # Final compressed images
│── app.js
