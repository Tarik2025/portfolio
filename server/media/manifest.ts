import path from "node:path";

export interface MediaAsset {
  id: string;
  legacyPath: string;
  filePath: string;
  contentType: string;
}

const assets: readonly MediaAsset[] = [
  { id: "resume", legacyPath: "/Resume.pdf", filePath: "Resume.pdf", contentType: "application/pdf" },
  { id: "certificate-aws-essential-training", legacyPath: "/certificates/aws-essential-training-for-developers.pdf", filePath: "certificates/aws-essential-training-for-developers.pdf", contentType: "application/pdf" },
  { id: "certificate-git-essential-training", legacyPath: "/certificates/git-essential-training.pdf", filePath: "certificates/git-essential-training.pdf", contentType: "application/pdf" },
  { id: "certificate-nodejs-essential-training", legacyPath: "/certificates/nodejs-essential-training.pdf", filePath: "certificates/nodejs-essential-training.pdf", contentType: "application/pdf" },
  { id: "certificate-secure-coding", legacyPath: "/certificates/programming-foundations-secure-coding.pdf", filePath: "certificates/programming-foundations-secure-coding.pdf", contentType: "application/pdf" },
  { id: "certificate-prompt-engineering", legacyPath: "/certificates/prompt-engineering-for-generative-ai.pdf", filePath: "certificates/prompt-engineering-for-generative-ai.pdf", contentType: "application/pdf" },
  { id: "certificate-software-development-lifecycle", legacyPath: "/certificates/software-development-lifecycle.pdf", filePath: "certificates/software-development-lifecycle.pdf", contentType: "application/pdf" },
  { id: "certificate-sql-essential-training", legacyPath: "/certificates/sql-essential-training.pdf", filePath: "certificates/sql-essential-training.pdf", contentType: "application/pdf" },
  { id: "certificate-test-automation-foundations", legacyPath: "/certificates/test-automation-foundations.pdf", filePath: "certificates/test-automation-foundations.pdf", contentType: "application/pdf" },
  { id: "certificate-typescript-essential-training", legacyPath: "/certificates/typescript-essential-training.pdf", filePath: "certificates/typescript-essential-training.pdf", contentType: "application/pdf" },
  { id: "image-antenna-nasa", legacyPath: "/images/antenna-nasa.jpg", filePath: "images/antenna-nasa.jpg", contentType: "image/jpeg" },
  { id: "image-clinical-research-nih", legacyPath: "/images/clinical-research-nih.jpg", filePath: "images/clinical-research-nih.jpg", contentType: "image/jpeg" },
  { id: "image-clinical-research-team", legacyPath: "/images/clinical-research-team.png", filePath: "images/clinical-research-team.png", contentType: "image/png" },
  { id: "image-computing-nasa", legacyPath: "/images/computing-nasa.jpg", filePath: "images/computing-nasa.jpg", contentType: "image/jpeg" },
  { id: "image-cuk", legacyPath: "/images/CUK.jpg", filePath: "images/CUK.jpg", contentType: "image/jpeg" },
  { id: "image-emmes-logo-spaced", legacyPath: "/images/emmes logo.jpg", filePath: "images/emmes logo.jpg", contentType: "image/jpeg" },
  { id: "image-emmes-logo", legacyPath: "/images/emmes-logo.jpg", filePath: "images/emmes-logo.jpg", contentType: "image/jpeg" },
  { id: "image-gautam", legacyPath: "/images/gautam.jpeg", filePath: "images/gautam.jpeg", contentType: "image/jpeg" },
  { id: "image-gautam-logo-jpeg", legacyPath: "/images/gautamlogo.jpeg", filePath: "images/gautamlogo.jpeg", contentType: "image/jpeg" },
  { id: "image-gautam-logo-png", legacyPath: "/images/gautamlogo.png", filePath: "images/gautamlogo.png", contentType: "image/png" },
  { id: "image-iitdh", legacyPath: "/images/IITdh.png", filePath: "images/IITdh.png", contentType: "image/png" },
  { id: "image-krayto-logo", legacyPath: "/images/kraytologo.jpeg", filePath: "images/kraytologo.jpeg", contentType: "image/jpeg" },
  { id: "image-cuk-logo", legacyPath: "/images/logocuk.png", filePath: "images/logocuk.png", contentType: "image/png" },
  { id: "image-moon-surface", legacyPath: "/images/moon-lro-surface.jpg", filePath: "images/moon-lro-surface.jpg", contentType: "image/jpeg" },
  { id: "image-narayana-logo", legacyPath: "/images/narayanalogo.png", filePath: "images/narayanalogo.png", contentType: "image/png" },
  { id: "image-narayana", legacyPath: "/images/naryana.jpeg", filePath: "images/naryana.jpeg", contentType: "image/jpeg" },
  { id: "image-narayana-1", legacyPath: "/images/naryana1.jpeg", filePath: "images/naryana1.jpeg", contentType: "image/jpeg" },
  { id: "image-profile", legacyPath: "/images/Profile.jpg", filePath: "images/Profile.jpg", contentType: "image/jpeg" },
  { id: "image-river-flow-nasa", legacyPath: "/images/river-flow-nasa.jpg", filePath: "images/river-flow-nasa.jpg", contentType: "image/jpeg" },
  { id: "image-sun-sdo-filament", legacyPath: "/images/sun-sdo-filament.jpg", filePath: "images/sun-sdo-filament.jpg", contentType: "image/jpeg" },
  { id: "image-tlogo", legacyPath: "/images/tlogo.jpg", filePath: "images/tlogo.jpg", contentType: "image/jpeg" },
  { id: "image-trainity", legacyPath: "/images/trainity.jpeg", filePath: "images/trainity.jpeg", contentType: "image/jpeg" },
  { id: "image-trainity-logo", legacyPath: "/images/trainitylogo.png", filePath: "images/trainitylogo.png", contentType: "image/png" },
  { id: "image-certificate-bsc", legacyPath: "/images/certificates/BSC.jpeg", filePath: "images/certificates/BSC.jpeg", contentType: "image/jpeg" },
  { id: "image-certificate-ml-pdf", legacyPath: "/images/certificates/ML.pdf", filePath: "images/certificates/ML.pdf", contentType: "application/pdf" },
  { id: "image-certificate-ml", legacyPath: "/images/certificates/ML_page-0001.jpg", filePath: "images/certificates/ML_page-0001.jpg", contentType: "image/jpeg" },
  { id: "image-project-anime", legacyPath: "/images/projects/anime1.jpeg", filePath: "images/projects/anime1.jpeg", contentType: "image/jpeg" },
  { id: "image-project-animie", legacyPath: "/images/projects/animie.jpeg", filePath: "images/projects/animie.jpeg", contentType: "image/jpeg" },
  { id: "image-project-antenna", legacyPath: "/images/projects/antenna.jpeg", filePath: "images/projects/antenna.jpeg", contentType: "image/jpeg" },
  { id: "image-project-embedded", legacyPath: "/images/projects/embedded.jpeg", filePath: "images/projects/embedded.jpeg", contentType: "image/jpeg" },
  { id: "image-project-ml", legacyPath: "/images/projects/ml.jpeg", filePath: "images/projects/ml.jpeg", contentType: "image/jpeg" },
  { id: "image-project-resume", legacyPath: "/images/projects/resume.png", filePath: "images/projects/resume.png", contentType: "image/png" },
  { id: "image-skill-backend", legacyPath: "/images/skills/backend.png", filePath: "images/skills/backend.png", contentType: "image/png" },
  { id: "image-skill-database", legacyPath: "/images/skills/database.png", filePath: "images/skills/database.png", contentType: "image/png" },
  { id: "image-skill-programming", legacyPath: "/images/skills/programming.jpeg", filePath: "images/skills/programming.jpeg", contentType: "image/jpeg" },
  { id: "image-skill-softskills", legacyPath: "/images/skills/softskills.png", filePath: "images/skills/softskills.png", contentType: "image/png" },
  { id: "image-skill-tools", legacyPath: "/images/skills/tools.png", filePath: "images/skills/tools.png", contentType: "image/png" },
  { id: "pdf-iitdh", legacyPath: "/Pdfs/IITDH.pdf", filePath: "Pdfs/IITDH.pdf", contentType: "application/pdf" },
  { id: "pdf-krayto", legacyPath: "/Pdfs/Krayto.pdf", filePath: "Pdfs/Krayto.pdf", contentType: "application/pdf" },
  { id: "pdf-resume", legacyPath: "/Pdfs/Tarik_SDE_Resume.pdf", filePath: "Pdfs/Tarik_SDE_Resume.pdf", contentType: "application/pdf" },
  { id: "pdf-trainity", legacyPath: "/Pdfs/trainity.pdf", filePath: "Pdfs/trainity.pdf", contentType: "application/pdf" },
];

const assetsById = new Map(assets.map((asset) => [asset.id, asset]));
const assetsByLegacyPath = new Map(assets.map((asset) => [asset.legacyPath, asset]));
const mediaRoot = path.resolve(__dirname, "../../media/files");

export function getMediaAssetById(id: string): MediaAsset | undefined {
  return assetsById.get(id);
}

export function getMediaAssets(): readonly MediaAsset[] {
  return assets;
}

export function getMediaAssetByLegacyPath(legacyPath: string): MediaAsset | undefined {
  let decodedPath: string;
  try {
    decodedPath = decodeURIComponent(legacyPath);
  } catch {
    return undefined;
  }
  return assetsByLegacyPath.get(decodedPath);
}

export function resolveMediaAssetPath(asset: MediaAsset): string | undefined {
  const resolvedPath = path.resolve(mediaRoot, asset.filePath);
  const relativePath = path.relative(mediaRoot, resolvedPath);
  if (relativePath === ".." || relativePath.startsWith(`..${path.sep}`) || path.isAbsolute(relativePath)) {
    return undefined;
  }
  return resolvedPath;
}
