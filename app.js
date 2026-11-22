// ==========================
//        Dependencies
// ==========================
require("dotenv").config();
const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const morgan = require("morgan");
const helmet = require("helmet");
const cors = require("cors");
const session = require("express-session");
const rateLimit = require("express-rate-limit");

const app = express();

// ==========================
//       MongoDB Model
// ==========================
const Contact = require("./models/contact");

// ==========================
//        Middleware
// ==========================
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());

// Session for admin auth
app.use(session({
  secret: process.env.SESSION_SECRET || "fallback-secret",
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 30 * 60 * 1000 } // 30 minutes
}));

// Rate limiting for contact API
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { success: false, msg: "Too many messages. Try again later." }
});

// ==========================
//    MongoDB Connection
// ==========================
const mongoURI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/portfolioDB";

mongoose.connect(mongoURI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ MongoDB Error:", err));

// ==========================
//     View Engine Setup
// ==========================
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ==========================
//       Static Files
// ==========================
app.use(express.static(path.join(__dirname, "public")));
app.use(express.static(path.join(__dirname, "client", "dist")));

// ==========================
//     Auth Middleware
// ==========================
function isAdmin(req, res, next) {
  if (req.session && req.session.isAdmin) return next();
  res.redirect("/messages");
}

// ==========================
//       Website Pages
// ==========================
app.get(
  ["/", "/about", "/skills", "/experience", "/experience/:slug", "/projects", "/projects/:slug", "/certifications", "/achievements", "/contact"],
  (req, res) => res.sendFile(path.join(__dirname, "client", "dist", "index.html"))
);
app.get("/education", (req, res) => res.render("education"));
app.get("/internships", (req, res) => res.render("internships"));
app.get("/certifications-achievements", (req, res) => res.render("certifications-achievements"));
app.get("/resume", (req, res) => res.render("resume"));

// ==========================
//   Contact API (Create)
// ==========================
app.post("/api/contact", contactLimiter, async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, msg: "All fields are required" });
    }

    const newMessage = new Contact({ name, email, message });
    await newMessage.save();

    res.status(201).json({ success: true, msg: "Message sent successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, msg: "Error saving message" });
  }
});

// ==========================
//   Login Page (GET)
// ==========================
app.get("/messages", (req, res) => {
  if (req.session && req.session.isAdmin) {
    return res.redirect("/admin/messages");
  }
  res.render("login", { error: null });
});

// ==========================
//   Login Handler (POST)
// ==========================
app.post("/messages", (req, res) => {
  const { userId, password } = req.body;
  const ADMIN_ID = process.env.ADMIN_ID || "TARIK2025";
  const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Apple@2302";

  if (userId !== ADMIN_ID || password !== ADMIN_PASSWORD) {
    return res.render("login", { error: "Invalid User ID or Password" });
  }

  req.session.isAdmin = true;
  res.redirect("/admin/messages");
});

// ==========================
//   Logout
// ==========================
app.get("/logout", (req, res) => {
  req.session.destroy();
  res.redirect("/");
});

// ==========================
//   Admin Messages (Read)
// ==========================
app.get("/admin/messages", isAdmin, async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.render("messages", { messages });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error loading messages");
  }
});

// ==========================
//   Mark as Read (Update)
// ==========================
app.put("/api/messages/:id/read", isAdmin, async (req, res) => {
  try {
    await Contact.findByIdAndUpdate(req.params.id, { isRead: true });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, msg: "Error updating message" });
  }
});

// ==========================
//   Delete Message
// ==========================
app.delete("/api/messages/:id", isAdmin, async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, msg: "Error deleting message" });
  }
});

// ==========================
//   Delete All Messages
// ==========================
app.delete("/api/messages", isAdmin, async (req, res) => {
  try {
    await Contact.deleteMany({});
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, msg: "Error deleting messages" });
  }
});

// ==========================
//       404 Handler
// ==========================
app.use((req, res) => {
  res.status(404).render("404");
});

// ==========================
//       Start Server
// ==========================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
