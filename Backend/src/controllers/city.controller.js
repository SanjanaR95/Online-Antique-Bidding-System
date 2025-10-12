import City from "../models/city.model.js";
import User from "../models/user.model.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";

export const getAllCities = asyncHandler(async (req, res) => {
  const data = await City.find().sort({ name: 1 });
  res.json(new ApiResponse(200, data));
});

export const getTopCitiesByUser = asyncHandler(async (req, res) => {
  // naive: group users by topCity
  const agg = await User.aggregate([
    { $match: { topCity: { $ne: "" } } },
    { $group: { _id: "$topCity", count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 5 }
  ]);
  res.json(new ApiResponse(200, agg));
});
