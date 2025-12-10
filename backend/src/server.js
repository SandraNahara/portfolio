// backend/src/server.js
import express from "express";
import cors from "cors";
import morgan from "morgan";

import projectsRouter from "./routes/projects.js";
import contactRouter from "./routes/contact.js"; // 🔹 nuevo import

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares globales
app.use(cors({ origin: true }));
app.use(express.json());
app.use(morgan("dev"));

// Rutas
app.use("/api/projects", projectsRouter);
app.use("/api/contact", contactRouter); // 🔹 montamos el router aquí

// Ruta simple de salud
app.get("/", (req, res) => {
  res.json({ status: "ok" });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Backend escuchando en http://localhost:${PORT}`);
});
