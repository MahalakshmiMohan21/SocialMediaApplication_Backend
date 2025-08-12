const Post = require("../models/Post");
const Notification = require("../models/Notification");

const createPost = async (req, res) => {
  try {
    const post = await Post.create({
      user: req.user.userId,    
      content: req.body.content,
      image: req.file?.filename
    });
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const likePost = async (req, res) => {
    const post = await Post.findById(req.params.id);
    if (!post.likes.includes(req.user.userId)) {
        post.likes.push(req.user.userId);
        await post.save();

        await Notification.create({
            user: post.user,
            message: "Someone liked your post"
        });
    }
    res.json(post);
};

const commentPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    post.comments.push({ user: req.user.userId, text: req.body.text });
    await post.save();

    await Notification.create({
      user: post.user,
      message: "Someone commented on your post"
    });

    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


module.exports = { createPost, likePost, commentPost };
