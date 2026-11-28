import express from "express";
import multer from "multer";
import { randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import path from "node:path";
const auth = require("../middleware");

const router = express.Router();
const uploadDirectory = path.resolve(__dirname, "../../media/uploads");
mkdirSync(uploadDirectory, { recursive: true });

const allowedMimeTypesByExtension: Record<string, readonly string[]> = {
  ".jpeg": ["image/jpeg"],
  ".jpg": ["image/jpeg"],
  ".png": ["image/png"],
  ".gif": ["image/gif"],
  ".webp": ["image/webp"],
  ".pdf": ["application/pdf"],
};

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDirectory),
  filename: (_req, file, cb) => cb(null, `${randomUUID()}${path.extname(file.originalname).toLowerCase()}`),
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();
    if (allowedMimeTypesByExtension[extension]?.includes(file.mimetype)) cb(null, true);
    else cb(new Error("Only JPEG, PNG, GIF, WebP images and PDFs are allowed"));
  }
});

// POST /api/upload - Admin: upload file
router.post("/", auth, (req, res) => {
  if (process.env.NODE_ENV === "production") {
    return res.status(503).json({
      success: false,
      msg: "Uploads are disabled in production. Add media to the server media library and redeploy.",
    });
  }

  upload.single("file")(req, res, (err) => {
    if (err) {
      return res.status(400).json({ success: false, msg: err.message });
    }
    if (!req.file) return res.status(400).json({ success: false, msg: "No file uploaded" });
    const url = `/uploads/${req.file.filename}`;
    res.json({ success: true, url });
  });
});

module.exports = router;
