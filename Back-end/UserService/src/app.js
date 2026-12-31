
import express from "express";
import cors from "cors";

import authUserRoutes from "./routes/authUserServiceRoutes.js";
import userRoutes from "./routes/userServiceRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authUserRoutes);
app.use("/api/users", userRoutes);

app.use((err, req, res, next) => {
  console.error(err);

  const status = err.status || (
    err.message.includes("Credenciais") ? 401 :
    err.message.includes("registado") ? 409 :
    err.message.includes("não encontrado") ? 404 :
    400
  );

  res.status(status).json({
    message: err.message || "Erro interno do servidor."
  });
});

export default app;
