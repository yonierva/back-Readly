import { Router } from "express";
import { registerUser, loginUser, logoutUser } from "../controllers/auth.controller.mjs";

const router = Router();

// Ruta para registrar un nuevo usuario
router.post("/register", registerUser);
// Ruta para iniciar sesión
router.post("/login", loginUser);

// Ruta para cerrar sesión
router.post("/logout", logoutUser);

export default router;