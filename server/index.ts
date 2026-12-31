require("dotenv").config();
import express from "express";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { rateLimit } from "express-rate-limit";
import { createHandler } from "graphql-http/lib/use/express";
import {
  publicPortfolioRoot,
  publicPortfolioSchema,
  publicPortfolioValidationRules,
} from "./graphql/publicSchema";
import { mediaReadRateLimit, mediaRouter, serveLegacyMedia } from "./routes/media";
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const app = express();
// Render sits behind one proxy; without this every visitor shares one rate limit.
app.set("trust proxy", 1);

app.use(morgan("dev"));
app.use(helmet({ crossOriginResourcePolicy: false, contentSecurityPolicy: false }));
app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true
}));

const graphqlRateLimit = rateLimit({
  windowMs: 60 * 1000,
  limit: 60,
  standardHeaders: true,
  legacyHeaders: false,
});

app.use("/graphql", (req, res, next) => {
  const requestId = randomUUID();
  res.locals.requestId = requestId;
  res.setHeader("x-request-id", requestId);
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST").status(405).json({
      errors: [{ message: "Only POST requests are supported." }],
    });
    return;
  }
  next();
});
app.post(
  "/graphql",
  graphqlRateLimit,
  express.json({ limit: "16kb" }),
  createHandler({
    schema: publicPortfolioSchema,
    rootValue: publicPortfolioRoot,
    context: (req) => ({ requestId: req.context.res.locals.requestId as string }),
    validationRules: publicPortfolioValidationRules,
  }),
);

// Middleware
app.use(express.json());

app.use("/api/media", mediaRouter);
app.get(
  ["/Resume.pdf", "/images/*", "/Pdfs/*", "/certificates/*"],
  mediaReadRateLimit,
  serveLegacyMedia,
);

if (process.env.NODE_ENV === "production") {
  app.use("/uploads", (_req, res) => {
    res.status(404).json({ success: false, msg: "Media not found" });
  });
} else {
  app.use("/uploads", express.static(path.join(__dirname, "../media/uploads"), {
    dotfiles: "deny",
    index: false,
  }));
}

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/upload", require("./routes/upload"));
app.use("/api/home", require("./routes/home"));
app.use("/api/messages", require("./routes/messages"));
app.use("/api/projects", require("./routes/projects"));
app.use("/api/skills", require("./routes/skills"));
app.use("/api/education", require("./routes/education"));
app.use("/api/internships", require("./routes/internships"));
app.use("/api/certifications", require("./routes/certifications"));

// Health check
app.get("/api/health", (req, res) => res.json({ status: "ok" }));

// Block admin from search engines
app.get("/robots.txt", (req, res) => {
  res.type("text/plain").send("User-agent: *\nDisallow: /admin\nDisallow: /api/");
});

// Serve client build in production
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../../client/dist")));
  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../../client/dist/index.html"));
  });
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
