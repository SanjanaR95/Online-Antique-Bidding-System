import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";

// placeholder for future payment provider webhook/flow
export const verifyPayment = asyncHandler(async (req, res) => {
  res.json(new ApiResponse(200, null, "Payment verified"));
});
