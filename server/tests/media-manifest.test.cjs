const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const {
  getMediaAssetById,
  getMediaAssets,
  getMediaAssetByLegacyPath,
  resolveMediaAssetPath,
} = require("../dist/media/manifest.js");

test("known media IDs and legacy URLs resolve to registered files", () => {
  const byId = getMediaAssetById("image-profile");
  const byLegacyPath = getMediaAssetByLegacyPath("/images/Profile.jpg");

  assert.equal(byId.filePath, "images/Profile.jpg");
  assert.equal(byLegacyPath.id, byId.id);
  assert.equal(path.basename(resolveMediaAssetPath(byId)), "Profile.jpg");
});

test("encoded legacy URLs are resolved without accepting unknown paths", () => {
  assert.equal(
    getMediaAssetByLegacyPath("/images/emmes%20logo.jpg").id,
    "image-emmes-logo-spaced",
  );
  assert.equal(getMediaAssetByLegacyPath("/images/not-registered.jpg"), undefined);
  assert.equal(getMediaAssetById("../.env"), undefined);
});

test("media file resolution rejects paths outside the central media directory", () => {
  const invalidAsset = {
    id: "invalid",
    legacyPath: "/invalid",
    filePath: "../../.env",
    contentType: "text/plain",
  };

  assert.equal(resolveMediaAssetPath(invalidAsset), undefined);
});

test("the manifest matches every file in the central media library", () => {
  const mediaRoot = path.resolve(__dirname, "../media/files");
  const actualFiles = [];
  const collectFiles = (directory) => {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const entryPath = path.join(directory, entry.name);
      if (entry.isDirectory()) collectFiles(entryPath);
      else actualFiles.push(path.relative(mediaRoot, entryPath).replaceAll(path.sep, "/"));
    }
  };
  collectFiles(mediaRoot);

  const registeredFiles = getMediaAssets().map((asset) => asset.filePath).sort();
  assert.deepEqual(actualFiles.sort(), registeredFiles);
  for (const asset of getMediaAssets()) {
    assert.ok(fs.statSync(resolveMediaAssetPath(asset)).isFile(), `${asset.legacyPath} is present`);
  }
});
