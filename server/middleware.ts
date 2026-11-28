import jwt from "jsonwebtoken";
import type { NextFunction, Request, Response } from "express";

function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ success: false, msg: "Unauthorized" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    req.admin = decoded;
    next();
  } catch {
    res.status(401).json({ success: false, msg: "Invalid token" });
  }
}

module.exports = authMiddleware;
