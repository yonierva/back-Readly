import { Router } from "express";
import { subirDocumento, obtenerDocumentos, eliminarDocumento } from "../controllers/documento.controller.mjs";
import { upload } from "../middlewares/upload.mjs";
import authMiddleware from "../middlewares/auth.mjs";

const router = Router();

// Ruta para subir un nuevo documento
router.post("/subir", authMiddleware, upload.single("archivo"), subirDocumento);
// Ruta para obtener la lista de documentos del usuario
router.get("/", authMiddleware, obtenerDocumentos);
// Ruta para eliminar un documento específico
router.delete("/:id", authMiddleware, eliminarDocumento);

export default router;
