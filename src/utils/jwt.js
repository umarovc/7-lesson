import jwt from "jsonwebtoken";
import { CustomError } from "./custom.error.js";

export const generateToken = (payload) => {
  const secretKey = process.env.JWT_SECRET_KEY;
  const expiresIn = process.env.JWT_EXPIRES_IN || "15h";

  if (!secretKey) {
    throw new CustomError("JWT_SECRET_KEY is not configured", 500);
  }

  return jwt.sign(payload, secretKey, { expiresIn });
};

export const verifyToken = (token) => {
  const secretKey = process.env.JWT_SECRET_KEY;

  if (!secretKey) {
    throw new CustomError("JWT_SECRET_KEY is not configured", 500);
  }

  try {
    return jwt.verify(token, secretKey);
  } catch {
    throw new CustomError("Invalid or expired token", 401);
  }
};
