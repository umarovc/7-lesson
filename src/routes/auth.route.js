import { Router } from "express";
import AuthController from "../controllers/auth.controller.js";

const authRouter = Router();

const authController = new AuthController();

authRouter.post("/auth/register", authController.register.bind(authController));
authRouter.post("/auth/login", authController.login.bind(authController));

export default authRouter;
