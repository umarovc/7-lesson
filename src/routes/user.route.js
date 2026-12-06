import { Router } from "express";
import UserController from "../controllers/user.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

export const userRouter = Router();

const userController = new UserController();

userRouter.get(
  "/users",
  authMiddleware,
  userController.getAll.bind(userController),
);
userRouter.get(
  "/users/me",
  authMiddleware,
  userController.getProfile.bind(userController),
);
