import { User } from "../models/index.js";
import bcrypt from "bcryptjs";
import { jwt } from "../utils/index.js";

async function register(req, res) {
    try {
        const { email, password } = req.body;

        // Validación de campos requeridos
        if (!email || !password) {
            return res.status(400).send({ 
                msg: "Email y contraseña son requeridos" 
            });
        }

        // Validación de formato de email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).send({ 
                msg: "Formato de email inválido" 
            });
        }

        // Validación de longitud de contraseña
        if (password.length < 6) {
            return res.status(400).send({ 
                msg: "La contraseña debe tener al menos 6 caracteres" 
            });
        }

        const emailLowerCase = email.toLowerCase();

        // Verificar si el usuario ya existe
        const existingUser = await User.findOne({ email: emailLowerCase });
        if (existingUser) {
            return res.status(409).send({ 
                msg: "El usuario ya existe" 
            });
        }

        // Crear nuevo usuario
        const user = new User({
            email: emailLowerCase,
        });

        // Hash de la contraseña
        const salt = bcrypt.genSaltSync(10);
        const hashPassword = bcrypt.hashSync(password, salt);
        user.password = hashPassword;

        // Guardar usuario en la base de datos
        const userStorage = await user.save();

        // Generar tokens
        const accessToken = jwt.createAccessToken(userStorage);
        const refreshToken = jwt.createRefreshToken(userStorage);

        // Retornar datos del usuario (sin contraseña) y tokens
        res.status(201).send({
            msg: "Usuario registrado exitosamente",
            user: {
                id: userStorage._id,
                email: userStorage.email
            },
            access: accessToken,
            refresh: refreshToken
        });

    } catch (error) {
        console.error("Error en register:", error);
        res.status(500).send({ 
            msg: "Error al registrar el usuario", 
            error: error.message 
        });
    }
}

async function login(req, res) {
    try {
        const { email, password } = req.body;

        // Validación de campos requeridos
        if (!email || !password) {
            return res.status(400).send({ 
                msg: "Email y contraseña son requeridos" 
            });
        }

        const emailLowerCase = email.toLowerCase();

        // Buscar usuario
        const userStorage = await User.findOne({ email: emailLowerCase });
        if (!userStorage) {
            return res.status(404).send({ 
                msg: "Usuario no encontrado" 
            });
        }

        // Verificar contraseña
        const passwordMatch = await bcrypt.compare(password, userStorage.password);
        if (!passwordMatch) {
            return res.status(401).send({ 
                msg: "Contraseña incorrecta" 
            });
        }

        // Generar tokens
        const accessToken = jwt.createAccessToken(userStorage);
        const refreshToken = jwt.createRefreshToken(userStorage);

        // Retornar respuesta exitosa
        res.status(200).send({
            msg: "Login exitoso",
            user: {
                id: userStorage._id,
                email: userStorage.email
            },
            access: accessToken,
            refresh: refreshToken
        });

    } catch (error) {
        console.error("Error en login:", error);
        res.status(500).send({ 
            msg: "Error en el servidor", 
            error: error.message 
        });
    }
}

async function refreshAccessToken(req, res) {
    try {
        const { refreshToken } = req.body;

        // Validar que se envió el token
        if (!refreshToken) {
            return res.status(400).send({ 
                msg: "Token requerido" 
            });
        }

        // Verificar si el token ha expirado
        const hasExpired = jwt.hasExpiredToken(refreshToken);
        if (hasExpired) {
            return res.status(401).send({ 
                msg: "Token expirado" 
            });
        }

        // Decodificar token
        const decoded = jwt.decode(refreshToken);
        if (!decoded || !decoded.user_id) {
            return res.status(400).send({ 
                msg: "Token inválido" 
            });
        }

        const { user_id } = decoded;

        // Buscar usuario
        const userStorage = await User.findById(user_id);
        if (!userStorage) {
            return res.status(404).send({ 
                msg: "Usuario no encontrado" 
            });
        }

        // Generar nuevo access token
        const newAccessToken = jwt.createAccessToken(userStorage);

        return res.status(200).send({
            msg: "Token renovado exitosamente",
            accessToken: newAccessToken
        });

    } catch (error) {
        console.error("Error en refreshAccessToken:", error);
        return res.status(500).send({ 
            msg: "Error del servidor", 
            error: error.message 
        });
    }
}

export const AuthController = {
    register,
    login,
    refreshAccessToken
};