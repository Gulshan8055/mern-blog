import Post from "../models/Post.js";
const populate = "name avatar";
export async function listPosts(req, res) {
  try {
    const { q, category, author } = req.query;
    const filter = { published: true };
    if (category) filter.category = category;
    if (author) filter.author = author;
    if (q) filter.$text = { $search: q };
    const posts = await Post.find(filter)
      .populate("author", populate)
      .sort({ createdAt: -1 });
    res.json(posts);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}
export async function getPost(req, res) {
  const post = await Post.findById(req.params.id)
    .populate("author", populate)
    .populate("comments.user", "name avatar");
  if (!post || !post.published)
    return res.status(404).json({ message: "Post not found" });
  res.json(post);
}
export async function createPost(req, res) {
  try {
    const { title, excerpt, content, coverImage, category, tags } = req.body;
    const post = await Post.create({
      title,
      excerpt,
      content,
      coverImage,
      category,
      tags,
      author: req.user._id,
    });
    res.status(201).json(await post.populate("author", populate));
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
}
export async function updatePost(req, res) {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    if (
      String(post.author) !== String(req.user._id) &&
      req.user.role !== "admin"
    )
      return res
        .status(403)
        .json({ message: "You can only edit your own posts" });
    Object.assign(post, req.body);
    await post.save();
    res.json(await post.populate("author", populate));
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
}
export async function deletePost(req, res) {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: "Post not found" });
  if (String(post.author) !== String(req.user._id) && req.user.role !== "admin")
    return res
      .status(403)
      .json({ message: "You can only delete your own posts" });
  await post.deleteOne();
  res.json({ message: "Post deleted" });
}
export async function toggleLike(req, res) {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: "Post not found" });
  const i = post.likes.findIndex((id) => String(id) === String(req.user._id));
  if (i >= 0) post.likes.splice(i, 1);
  else post.likes.push(req.user._id);
  await post.save();
  res.json({ likes: post.likes.length, liked: i < 0 });
}
export async function addComment(req, res) {
  const text = req.body.text?.trim();
  if (!text)
    return res.status(400).json({ message: "Comment cannot be empty" });
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: "Post not found" });
  post.comments.push({ user: req.user._id, text });
  await post.save();
  await post.populate("comments.user", "name avatar");
  res.status(201).json(post.comments.at(-1));
}
export async function myPosts(req, res) {
  const posts = await Post.find({ author: req.user._id })
    .populate("author", populate)
    .sort({ createdAt: -1 });
  res.json(posts);
}
