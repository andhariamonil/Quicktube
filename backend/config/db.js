import dotenv from "dotenv";
import pkg from "pg";
import pgvector from "pgvector";

dotenv.config(); // ✅ Load .env before using process.env

const { Client } = pkg;

export const client = new Client({
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || "5432", 10),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

export const initDb = async () => {
  try {
    await client.connect();
    console.log("✅ PostgreSQL connected successfully");

    // Ensure pgvector extension exists
    await client.query("CREATE EXTENSION IF NOT EXISTS vector");
    console.log("✅ pgvector extension ensured");
  } catch (error) {
    console.error("❌ Database connection error:", error);
    throw error; // rethrow to stop server startup if DB fails
  }
};
