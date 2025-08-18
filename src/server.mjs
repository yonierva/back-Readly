import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.routes.mjs";
import documentoRoutes from "./routes/documento.routes.mjs";

dotenv.config();
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// // Rutas
app.use("/auth", authRoutes);
app.use("/documentos", documentoRoutes);


// Conexión a MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ Conectado a MongoDB"))
    .catch(err => console.error("❌ Error de conexión:", err));

// Servidor
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`));
