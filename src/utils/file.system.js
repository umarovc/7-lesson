import path from "path";
import fs from "fs/promises";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..", "data");

export const readFile = async (fileName) => {
  const filePath = path.join(rootDir, fileName);
  try {
    const file = await fs.readFile(filePath, "utf-8");
    return file.trim() ? JSON.parse(file) : [];
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }
    throw error;
  }
};

export const writeFile = async (fileName, data) => {
  const filePath = path.join(rootDir, fileName);
  const content =
    typeof data === "string" ? data : JSON.stringify(data, null, 2);
  await fs.writeFile(filePath, content, "utf-8");
};
