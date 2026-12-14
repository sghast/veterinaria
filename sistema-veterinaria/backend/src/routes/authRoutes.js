import express from "express";
import { registrarUsuario, iniciarSesion, obtenerPerfil, confirmarCuenta } from "../controllers/authController.js";
import verificarToken from "../middleware/authMiddleware.js";
import autorizarRoles from "../middleware/roleMiddleware.js";

const router = express.Router();

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Registrar un nuevo usuario
 *     description: Registra un usuario y envía un correo de confirmación.
 *     tags: [Autenticación]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nombre
 *               - apellido
 *               - direccion
 *               - celular
 *               - correo
 *               - password
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: Alan
 *               apellido:
 *                 type: string
 *                 example: Reyes
 *               direccion:
 *                 type: string
 *                 example: Av. Principal 123
 *               celular:
 *                 type: string
 *                 example: "0962232084"
 *               correo:
 *                 type: string
 *                 format: email
 *                 example: alan@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: Alan123
 *     responses:
 *       201:
 *         description: Usuario registrado correctamente
 *       400:
 *         description: Datos incompletos o inválidos
 *       409:
 *         description: El correo ya está registrado
 *       503:
 *         description: Cuenta creada, pero no se pudo enviar el correo
 *       500:
 *         description: Error interno del servidor
 */
router.post("/register", registrarUsuario);

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Iniciar sesión
 *     description: Autentica al usuario y genera un token JWT.
 *     tags: [Autenticación]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - correo
 *               - password
 *             properties:
 *               correo:
 *                 type: string
 *                 format: email
 *                 example: ana@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: SmartVet$2026
 *     responses:
 *       200:
 *         description: Inicio de sesión exitoso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *                   description: Token JWT de acceso
 *       400:
 *         description: Datos incompletos
 *       401:
 *         description: Credenciales incorrectas
 *       403:
 *         description: Correo electrónico no confirmado
 *       500:
 *         description: Error interno del servidor
 */
router.post("/login", iniciarSesion);

router.get("/perfil", verificarToken, obtenerPerfil);
router.get("/admin", verificarToken, autorizarRoles("administrador"),
    (req, res) => {
        res.json({
            mensaje: "Bienvenido al área de administración"
        });
    });

/**
 * @swagger
 * /api/auth/confirm/{token}:
 *   post:
 *     summary: Confirmar correo electrónico
 *     description: Confirma la cuenta mediante un token de confirmación.
 *     tags: [Autenticación]
 *     security: []
 *     parameters:
 *       - in: path
 *         name: token
 *         required: true
 *         description: Token recibido por correo electrónico
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Correo confirmado correctamente
 *       400:
 *         description: Token inválido, expirado o utilizado
 *       500:
 *         description: Error interno del servidor
 */
router.post("/confirm/:token", confirmarCuenta);

export default router;