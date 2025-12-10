import { Router } from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const router = Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataPath = path.join(__dirname, "..", "data", "projects.json");
router.get("/", (req, res) => {
  try {
    const json = fs.readFileSync(dataPath, "utf-8");
    res.json(JSON.parse(json));
  } catch (e) {
    res.status(500).json({ error: "No se pudieron cargar los proyectos" });
  }
});
export default router;
