import dotenv from "dotenv";

dotenv.config();

const requiredVars = ["PORT", "NODE_ENV"];

const missing = requiredVars.filter((v) => !process.env[v]);

if (missing.length > 0) {
  console.error(`Faltan variables de entorno requeridas: ${missing.join(", ")}`);
  process.exit(1);
}

export const env = {
  port: parseInt(process.env.PORT, 10),
  nodeEnv: process.env.NODE_ENV,
};