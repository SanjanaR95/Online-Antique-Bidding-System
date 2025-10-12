import jwt from "jsonwebtoken";

export const signToken = (payload, expiresIn = process.env.JWT_EXPIRES_IN) =>
  jwt.sign(payload, process.env.JWT_SECRET, { expiresIn });

export const verifyToken = (token) =>
  jwt.verify(token, process.env.JWT_SECRET);

export const signResetToken = (payload, expiresIn = "15m") =>
  jwt.sign(payload, process.env.RESET_TOKEN_SECRET, { expiresIn });

export const verifyResetToken = (token) =>
  jwt.verify(token, process.env.RESET_TOKEN_SECRET);
