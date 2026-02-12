const express = require("express");
const multer = require("multer");
const uploadFile = require("./service/storage.service");
const Post = require("./models/post.model");
const cors=require("cors")

const app = express();
app.use(express.json());

const upload = multer({ storage: multer.memoryStorage() });

/* Create Post */
app.post("/create-post", upload.single("image"), async (req, res) => {
  const result = await uploadFile(req.file.buffer);

  const post = await Post.create({
    image: result.url,
    caption: req.body.caption
  });

  res.json(post);
});

/* Get All Posts */
app.get("/posts", async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  res.json(posts);
});

module.exports = app;
