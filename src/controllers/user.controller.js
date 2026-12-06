import { UserService } from "../services/user.service.js";

class UserController {
  userService = new UserService();

  async getAll(req, res) {
    try {
      const users = await this.userService.getAllUsers();
      res.status(200).json({
        message: "success",
        users,
      });
    } catch (error) {
      res.status(error.status_code || 500).json({
        message: error.message || "Internal server error",
      });
    }
  }

  async getProfile(req, res) {
    try {
      const user = await this.userService.getUserById(req.user.id);
      res.status(200).json({
        message: "success",
        user,
      });
    } catch (error) {
      res.status(error.status_code || 500).json({
        message: error.message || "Internal server error",
      });
    }
  }
}

export default UserController;
