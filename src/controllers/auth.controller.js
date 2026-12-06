import { AuthService } from "../services/auth.service.js";

class AuthController {
  authService = new AuthService();

  async register(req, res) {
    try {
      const { token, user } = await this.authService.registerService(req.body);
      res.status(201).json({
        message: "success",
        token,
        user,
      });
    } catch (error) {
      res.status(error.status_code || 500).json({
        message: error.message || "Internal server error",
      });
    }
  }

  async login(req, res) {
    try {
      const { token, user } = await this.authService.loginService(req.body);
      res.status(200).json({
        message: "success",
        token,
        user,
      });
    } catch (error) {
      res.status(error.status_code || 500).json({
        message: error.message || "Internal server error",
      });
    }
  }
}

export default AuthController;
