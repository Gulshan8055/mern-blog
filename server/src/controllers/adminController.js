import User from "../models/User.js";
import Post from "../models/Post.js";
export async function stats(req, res) {
  const [users, posts, comments] = await Promise.all([
    User.countDocuments(),
    Post.countDocuments(),
    Post.aggregate([
      { $project: { count: { $size: "$comments" } } },
      { $group: { _id: null, total: { $sum: "$count" } } },
    ]),
  ]);
  res.json({ users, posts, comments: comments[0]?.total || 0 });
}
export async function users(req, res) {
  res.json(await User.find().select("-password").sort({ createdAt: -1 }));
}
export async function changeRole(req, res) {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  if (String(user._id) === String(req.user._id))
    return res.status(400).json({ message: "You cannot change your own role" });
  user.role = user.role === "admin" ? "user" : "admin";
  await user.save();
  res.json({ message: "Role updated", role: user.role });
}
export async function deleteUser(req, res) {
  if (String(req.params.id) === String(req.user._id))
    return res
      .status(400)
      .json({ message: "You cannot delete your own account" });
  await User.findByIdAndDelete(req.params.id);
  await Post.deleteMany({ author: req.params.id });
  res.json({ message: "User and their posts deleted" });
}
export async function allComments(req, res) {
  const posts = await Post.find({ "comments.0": { $exists: true } })
    .populate("comments.user", "name email")
    .select("title comments");
  res.json(
    posts.flatMap((p) =>
      p.comments.map((c) => ({
        _id: c._id,
        text: c.text,
        createdAt: c.createdAt,
        user: c.user,
        postTitle: p.title,
        postId: p._id,
      })),
    ),
  );
}
