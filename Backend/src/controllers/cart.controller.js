import Cart from "../models/cart.model.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";

export const getCartItems = asyncHandler(async (req, res) => {
  const items = await Cart.find({ user: req.user._id }).populate("auction");
  res.json(new ApiResponse(200, { data: items }));
});

export const deleteCartItem = asyncHandler(async (req, res) => {
  await Cart.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  res.json(new ApiResponse(200, null, "Cart item removed"));
});
