import ProductCategory from "../models/productCategory.model.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";

export const getAllCategories = asyncHandler(async (req, res) => {
  const data = await ProductCategory.find().sort({ name: 1 });
  res.json(new ApiResponse(200, data));
});

export const createCategory = asyncHandler(async (req, res) => {
  const data = await ProductCategory.create(req.body);
  res.status(201).json(new ApiResponse(201, { data }, "Category created"));
});

export const getSingleCategory = asyncHandler(async (req, res) => {
  const data = await ProductCategory.findById(req.params.id);
  res.json(new ApiResponse(200, { data }));
});

export const updateCategory = asyncHandler(async (req, res) => {
  const data = await ProductCategory.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(new ApiResponse(200, { data }, "Category updated"));
});

export const deleteCategory = asyncHandler(async (req, res) => {
  await ProductCategory.findByIdAndDelete(req.params.id);
  res.json(new ApiResponse(200, null, "Category deleted"));
});

export const getCategoriesMoreDetail = asyncHandler(async (req, res) => {
  const data = await ProductCategory.find().select("name count");
  res.json(new ApiResponse(200, data));
});

export const getTopCategories = asyncHandler(async (req, res) => {
  const data = await ProductCategory.find().sort({ count: -1 }).limit(5);
  res.json(new ApiResponse(200, data));
});
