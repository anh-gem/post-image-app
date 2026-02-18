const express = require("express");
const postModel = require("./models/post.model");
const multer = require("multer");
const app = express();
const uploadFile = require("./services/storage.service");
const cors = require("cors");
app.use(express.json());
app.use(cors());

const upload = multer({ storage: multer.memoryStorage() });

//POST
app.post("/create-post", upload.single("image"), async (req, res) => {
  const data = req.body;

  const result = await uploadFile(req.file.buffer);
  const post = await postModel.create({
    image: result.url,
    caption: data.caption,
  });
  res.status(201).json({
    message: "Post created successfully",
    post,
  });
});

app.get("/posts", async (req, res) => {
  const posts = await postModel.find();
  return res.status(200).json({
    message: "Posts fetched successfully",
    posts,
  });
});
module.exports = app;
