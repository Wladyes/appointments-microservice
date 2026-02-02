import { DataSource } from "typeorm";
import { config } from "dotenv";
import { Appointment } from "../entities/Appointment.entity";

config();

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || "5432"),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: process.env.DB_SYNC === "true",
  logging: true,
  entities: [Appointment],
});
