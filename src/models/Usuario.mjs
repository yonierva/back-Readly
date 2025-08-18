import mongoose from "mongoose";

const usuarioSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    googleId: { type: String, sparse: true, unique: true },
    fechaRegistro: { type: Date, default: Date.now }
});

export default mongoose.model("Usuarios", usuarioSchema, "Usuarios");