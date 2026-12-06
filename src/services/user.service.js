import { readFile } from "../utils/file.system.js";
import { CustomError } from "../utils/custom.error.js";

const USERS_FILE = "users.json";

export class UserService {
  async getAllUsers() {
    const users = await readFile(USERS_FILE);
    return users.map(({ password: _, ...safeUser }) => safeUser);
  }

  async getUserById(id) {
    const users = await readFile(USERS_FILE);
    const user = users.find((u) => u.id === id);

    if (!user) {
      throw new CustomError("User not found", 404);
    }

    const { password: _, ...safeUser } = user;
    return safeUser;
  }
}
