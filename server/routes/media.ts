import express, { type RequestHandler } from "express";
import { rateLimit } from "express-rate-limit";
import {
  getMediaAssetById,
  getMediaAssetByLegacyPath,
  resolveMediaAssetPath,
} from "../media/manifest";

const router = express.Router();

export const mediaReadRateLimit = rateLimit({
  windowMs: 60 * 1000,
  limit: 300,
  standardHeaders: true,
  legacyHeaders: false,
});

function sendAsset(asset: NonNullable<ReturnType<typeof getMediaAssetById>>, res: express.Response): void {
  const filePath = resolveMediaAssetPath(asset);
  if (!filePath) {
    res.status(404).json({ success: false, msg: "Media not found" });
    return;
  }

  res.setHeader("Content-Type", asset.contentType);
  res.setHeader("Content-Disposition", "inline");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Cache-Control", "public, max-age=3600");
  res.sendFile(filePath, (error) => {
    if (!error) return;
    console.error(JSON.stringify({
      event: "media.file_unavailable",
      mediaId: asset.id,
      errorName: error.name,
    }));
    if (!res.headersSent) {
      res.status(503).json({ success: false, msg: "Media is temporarily unavailable" });
    }
  });
}

router.get("/:mediaId", mediaReadRateLimit, (req, res) => {
  const asset = getMediaAssetById(req.params.mediaId);
  if (!asset) {
    res.status(404).json({ success: false, msg: "Media not found" });
    return;
  }
  sendAsset(asset, res);
});

router.use((_req, res) => {
  res.status(404).json({ success: false, msg: "Media not found" });
});

export const serveLegacyMedia: RequestHandler = (req, res) => {
  const asset = getMediaAssetByLegacyPath(req.path);
  if (!asset) {
    res.status(404).json({ success: false, msg: "Media not found" });
    return;
  }
  sendAsset(asset, res);
};

export { router as mediaRouter };
