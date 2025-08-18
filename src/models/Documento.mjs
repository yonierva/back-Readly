import mongoose from "mongoose";

const documentoSchema = new mongoose.Schema({
    titulo: { type: String, required: true },
    archivo: { type: String, required: true },
    propietario: { type: mongoose.Schema.Types.ObjectId, ref: "Usuarios", required: true },
    fechaCreacion: { type: Date, default: Date.now }
});

export default mongoose.model("Documentos", documentoSchema, "Documentos");