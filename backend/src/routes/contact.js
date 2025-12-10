// backend/src/routes/contact.js
import express from "express";

const router = express.Router();

// POST /api/contact
router.post("/", async (req, res) => {
  const { name, email, message } = req.body;

  // Construimos el "payload" que viene del frontend
  const payload = { name, email, message };

  // Lo mostramos en la terminal del backend
  console.log("📨 Nuevo mensaje de contacto recibido:", payload);

  // Validación básica (si quieres mantenerla)
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Datos incompletos" });
  }

  // Por ahora NO enviamos correo, solo respondemos ok:true
  return res.json({ ok: true });
});

export default router;
