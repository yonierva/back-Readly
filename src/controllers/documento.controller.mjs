import Documento from "../models/Documento.mjs";

export const subirDocumento = async (req, res) => {
    try {
        const { titulo } = req.body;
        const archivo = req.file.filename;

        // Crear un nuevo documento
        const nuevoDocumento = new Documento({
            titulo,
            archivo,
            propietario: req.user.id
        });

        await nuevoDocumento.save();
        res.status(201).json({ message: "Documento subido exitosamente", documento: nuevoDocumento });
    }
    catch (error) {
        console.error("Error al subir documento:", error);
        res.status(500).json({ message: "Error interno del servidor" });
    }
};

export const obtenerDocumentos = async (req, res) => {
    try {
        const documentos = await Documento.find({ propietario: req.user.id })
        res.status(200).json(documentos);
    } catch (error) {
        console.error("Error al obtener documentos:", error);
        res.status(500).json({ message: "Error interno del servidor" });
    }
};

export const eliminarDocumento = async (req, res) => {
    try {
        const { id } = req.params;

        // Verificar si el documento existe
        const documento = await Documento.findById(id);
        if (!documento) {
            return res.status(404).json({ message: "Documento no encontrado" });
        }

        // Verificar si el usuario es el propietario del documento
        if (documento.propietario.toString() !== req.user.id) {
            return res.status(403).json({ message: "No tienes permiso para eliminar este documento" });
        }

        await Documento.findByIdAndDelete(id);
        res.status(200).json({ message: "Documento eliminado exitosamente" });
    } catch (error) {
        console.error("Error al eliminar documento:", error);
        res.status(500).json({ message: "Error interno del servidor" });
    }
};