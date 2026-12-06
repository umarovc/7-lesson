import { readFile, writeFile } from "../utils/file.system.js";
import { generateToken } from "../utils/jwt.js";
import { CustomError } from "../utils/custom.error.js";
import bcrypt from "bcrypt";

const USERS_FILE = "users.json";

export class AuthService {
  async registerService(body) {
    const { firstname, lastname, username, password } = body || {};

    if (
      typeof firstname !== "string" ||
      typeof lastname !== 
      "string" ||
      typeof username !== "string" ||
      typeof password !== "string" ||
      !firstname.trim() ||
      !lastname.trim() ||
      !username.trim() ||
      !password.trim()
    ) {
      throw new CustomError(
        "firstname, lastname, username and password are required",
        400,
      );
    }

    const users = await readFile(USERS_FILE);
    const trimmedUsername = username.trim();

    const existingUser = users.find(
      (user) => user.username === trimmedUsername,
    );
    if (existingUser) {
      throw new CustomError("User already exists", 409);
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const newUser = {
      id: Date.now(),
      firstname: firstname.trim(),
      lastname: lastname.trim(),
      username: trimmedUsername,
      password: hashedPassword,
    };

    users.push(newUser);
    await writeFile(USERS_FILE, users);

    const token = generateToken({ id: newUser.id, username: newUser.username });
    const { password: _, ...safeUser } = newUser;

    return { token, user: safeUser };
  }

  async loginService(body) {
    const { username, password } = body || {};

    if (
      typeof username !== "string" ||
      typeof password !== "string" ||
      !username.trim() ||
      !password.trim()
    ) {
      throw new CustomError("username and password are required", 400);
    }

    const users = await readFile(USERS_FILE);
    const trimmedUsername = username.trim();

    const user = users.find((u) => u.username === trimmedUsername);
    if (!user) {
      throw new CustomError("Invalid username or password", 401);
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new CustomError("Invalid username or password", 401);
    }

    const token = generateToken({ id: user.id, username: user.username });
    const { password: _, ...safeUser } = user;

    return { token, user: safeUser };
  }
}
