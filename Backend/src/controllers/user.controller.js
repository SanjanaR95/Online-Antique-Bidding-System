import User from "../models/user.model.js";
import ApiResponse from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";
import { signToken } from "../utils/tokens.js";

// Cookie options (safe defaults for dev; tighten in prod with secure: true + sameSite: "none")
const cookieOpts = {
  httpOnly: true,
  sameSite: "lax",
  // secure: true, // uncomment when serving over HTTPS
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
};

export const register = asyncHandler(async (req, res) => {
  const { fullName, email, password } = req.body;
  if (!fullName || !email || !password) throw new ApiError(400, "Missing fields");

  const exists = await User.findOne({ email });
  if (exists) throw new ApiError(409, "Email already registered");

  const user = await User.create({ fullName, email, password });

  const token = signToken({ _id: user._id, userType: user.userType });

  const safeUser = user.toObject();
  delete safeUser.password;

  res
    .status(201)
    .cookie("token", token, cookieOpts)
    .json(new ApiResponse(201, { user: safeUser }, "Registration successful"));
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) throw new ApiError(400, "Email and password are required");

  // IMPORTANT: select the password explicitly so bcrypt can compare
  const user = await User.findOne({ email }).select("+password +userType");
  if (!user) throw new ApiError(401, "Invalid credentials");

  const isMatch = await user.comparePassword(password);
  if (!isMatch) throw new ApiError(401, "Invalid credentials");

  const token = signToken({ _id: user._id, userType: user.userType });

  const safeUser = user.toObject();
  delete safeUser.password;

  res
    .cookie("token", token, cookieOpts)
    .json(new ApiResponse(200, { user: safeUser }, "Login successful"));
});

export const logout = asyncHandler(async (req, res) => {
  res.clearCookie("token").json(new ApiResponse(200, null, "Logged out"));
});

export const currentUser = asyncHandler(async (req, res) => {
  // req.user is set by protect middleware
  res.json(new ApiResponse(200, { user: req.user }, "OK"));
});

export const updateProfile = asyncHandler(async (req, res) => {
  const { fullName, profilePicture } = req.body;

  const updated = await User.findByIdAndUpdate(
    req.user._id,
    { $set: { ...(fullName ? { fullName } : {}), ...(profilePicture ? { profilePicture } : {}) } },
    { new: true }
  ).select("-password");

  res.json(new ApiResponse(200, { user: updated }, "Profile updated"));
});

export const getAllUsers = asyncHandler(async (req, res) => {
  const data = await User.find().select("-password");
  res.json(new ApiResponse(200, data));
});

export const getUserById = asyncHandler(async (req, res) => {
  const data = await User.findById(req.params.id).select("-password");
  if (!data) throw new ApiError(404, "User not found");
  res.json(new ApiResponse(200, { user: data }));
});

export const updateUserById = asyncHandler(async (req, res) => {
  const data = await User.findByIdAndUpdate(req.params.id, req.body, { new: true }).select("-password");
  if (!data) throw new ApiError(404, "User not found");
  res.json(new ApiResponse(200, { user: data }, "User updated"));
});

export const deleteUserById = asyncHandler(async (req, res) => {
  const deleted = await User.findByIdAndDelete(req.params.id);
  if (!deleted) throw new ApiError(404, "User not found");
  res.json(new ApiResponse(200, null, "User deleted"));
});

export const getTopSellers = asyncHandler(async (req, res) => {
  // Keep simple for now; refine later with real metrics
  const sellers = await User.find({ userType: { $in: ["seller", "admin"] } })
    .select("-password")
    .limit(5);
  res.json(new ApiResponse(200, sellers));
});
