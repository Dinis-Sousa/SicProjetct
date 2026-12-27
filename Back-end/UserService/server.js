
import dotenv from "dotenv";
import app from "./src/app.js";
import db from "./src/config/database.js";

dotenv.config();

const PORT = process.env.PORT || 3001;

try {
  await db.query("SELECT 1");

  app.listen(PORT, () => {
    console.log(`User Service ativo na porta ${PORT}`);
  });
} catch (error) {
  console.error("Erro ao ligar à base de dados:", error);
  process.exit(1);
}
