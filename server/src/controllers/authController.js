import bcrypt from "bcryptjs";
import User from "../models/User.js";
import { signToken } from "../utils/token.js";
const safeUser = (u) => ({
  _id: u._id,
  name: u.name,
  email: u.email,
  bio: u.bio,
  avatar: u.avatar,
  role: u.role,
});
export async function signup(req, res) {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res
        .status(400)
        .json({ message: "Name, email and password are required" });
    if (password.length < 6)
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters" });
    if (await User.findOne({ email }))
      return res.status(409).json({ message: "Email already registered" });
    const user = await User.create({
      name,
      email,
      password: await bcrypt.hash(password, 12),
    });
    res.status(201).json({ token: signToken(user._id), user: safeUser(user) });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}
export async function login(req, res) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select("+password");
    if (!user || !(await bcrypt.compare(password || "", user.password)))
      return res.status(401).json({ message: "Invalid email or password" });
    res.json({ token: signToken(user._id), user: safeUser(user) });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}
export async function me(req, res) {
  res.json({ user: safeUser(req.user) });
}
export async function updateProfile(req, res) {
  try {
    const { name, bio, avatar } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, bio, avatar },
      { new: true, runValidators: true },
    );
    res.json({ user: safeUser(user) });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
}
