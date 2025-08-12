const express = require("express");
const { followUser,getAllUsers } = require("../controllers/userController");
const protect = require("../middlewares/authMiddleware");
const router = express.Router();

router.post("/follow/:id", protect, followUser);
router.get("/getAll", protect, getAllUsers);

module.exports = router;
