// models/Post.js
const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  user: { type: String, required: true },  // store userId like "USER001"
  content: String,
  image: String,
  likes: [{ type: String }],    // likes store userIds too
  comments: [
    {
      user: String,             // commenter userId
      text: String,
      createdAt: { type: Date, default: Date.now }
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model("Post", postSchema);
