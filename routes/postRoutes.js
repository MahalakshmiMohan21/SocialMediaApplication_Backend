const express = require("express");
const multer = require("multer");
const { createPost, likePost, commentPost } = require("../controllers/postController");
const protect = require("../middlewares/authMiddleware");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/", protect, upload.single("image"), createPost);
router.post("/:id/like", protect, likePost);
router.post("/:id/comment", protect, commentPost);

module.exports = router;
