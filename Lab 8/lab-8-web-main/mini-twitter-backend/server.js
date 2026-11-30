const express = require("express");
const app = express();

app.use(express.json());

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  res.header("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

const posts = [];
const comments = [];
let nextPostId = 1;
let nextCommentId = 1;

const findPost = (idParam) => posts.find((p) => p.id === Number(idParam));

app.get("/posts", (req, res) => {
  res.json(posts);
});

app.get("/posts/:id", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(post);
});

app.post("/posts", (req, res) => {
  const name = req.body.name ?? req.body.title;
  const { content } = req.body;
  if (!name || !content) {
    return res.status(400).json({ error: "name and content are required" });
  }
  const post = { id: nextPostId++, name, content };
  posts.push(post);
  console.log("Saved Successfully");
  res.status(201).json(post);
});

app.put("/posts/:id", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) return res.status(404).json({ error: "Post not found" });

  const name = req.body.name ?? req.body.title;
  const { content } = req.body;
  if (name !== undefined) post.name = name;
  if (content !== undefined) post.content = content;
  res.json(post);
});

app.delete("/posts/:id", (req, res) => {
  const index = posts.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Post not found" });

  const [removed] = posts.splice(index, 1);
  for (let i = comments.length - 1; i >= 0; i--) {
    if (comments[i].postId === removed.id) comments.splice(i, 1);
  }
  res.status(204).end();
});

app.get("/posts/:id/comments", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(comments.filter((c) => c.postId === post.id));
});

app.post("/posts/:id/comments", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) return res.status(404).json({ error: "Post not found" });

  const { comment } = req.body;
  if (!comment) return res.status(400).json({ error: "comment is required" });

  const newComment = { id: nextCommentId++, postId: post.id, comment };
  comments.push(newComment);
  res.status(201).json(newComment);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
