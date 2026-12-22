import express from "express";
import cors from "cors";
import { readFileSync } from "node:fs";
import authRoutes from "./routes/authRoutes.js";
import errorMiddleware from "./middleware/errorMiddleware.js";
import swaggerUi from 'swagger-ui-express'
import swaggerSpec from './config/swagger.js'
import usuarioRoutes from './routes/usuarioRoutes.js'

const app = express();
const swaggerJson = JSON.parse(
  readFileSync(
    new URL("./docs/swagger.json", import.meta.url),
    "utf8"
  )
);

//Permite solicitudes desde el frontend
app.use(cors({
    origin: "http://localhost:5173"
}));

//Permite recibir datos en formato JSON.
app.use(express.json());

//Ruta de prueba
app.get("/", (req, res) => {
    res.json({
        mensaje: "API SmartVET funcionando correctamente por Alan Reyes"
    });
});

app.use(
  "/api-docs",
  swaggerUi.serveFiles(swaggerSpec),
  swaggerUi.setup(swaggerSpec)
);

app.use(
  "/api-docs-json",
  swaggerUi.serveFiles(swaggerJson),
  swaggerUi.setup(swaggerJson)
);

app.use("/api/auth", authRoutes);

app.use('/api/usuarios', usuarioRoutes)

app.use((req, res) => {
    res.status(404).json({
        mensaje: "Ruta no encontrada"
    });
});

app.use(errorMiddleware);

export default app;