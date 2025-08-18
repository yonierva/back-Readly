import Usuario from "../models/Usuario.mjs";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Verificar si el usuario ya existe
        const existingEmail = await Usuario.findOne({ email });
        if (existingEmail) {
            return res.status(400).json({ message: "El correo ya está registrado" });
        }

        // Hashear la contraseña
        const hashedPassword = await bcrypt.hash(password, 10);

        // Crear el nuevo usuario
        const newUser = new Usuario({ name, email, passwordHash: hashedPassword });

        await newUser.save();
        res.status(201).json({ message: "Usuario registrado exitosamente", user: { id: newUser._id, name: newUser.name, email: newUser.email } });

    }
    catch (error) {
        console.error("Error al registrar usuario:", error);
        res.status(500).json({ message: "Error interno del servidor" });
    }
};

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Verificar si el usuario existe
        const usuario = await Usuario.findOne({ email });
        if (!Usuario) {
            return res.status(400).json({ message: "Credenciales inválidas" });
        }

        // Verificar la contraseña
        const isPasswordValid = await bcrypt.compare(password, usuario.passwordHash);

        if (!isPasswordValid) {
            return res.status(400).json({ message: "Credenciales inválidas" });
        }

        // Generar token JWT
        const token = jwt.sign({ id: usuario._id }, process.env.JWT_SECRET, { expiresIn: "1d" });

        res.status(201).json({ token });
    }
    catch (error) {
        console.error("Error al iniciar sesión:", error);
        res.status(500).json({ message: "Error interno del servidor" });
    }
};

export const logoutUser = (req, res) => {
    // Aquí podrías manejar el cierre de sesión, como eliminar el token del cliente
    res.json({ message: "Usuario desconectado exitosamente" });
}