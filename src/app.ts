import "reflect-metadata";
import express from "express";
import { config } from "dotenv";
import { AppDataSource } from "./config/database";
import appointmentRoutes from "./routes/appointmentRoutes";
import { specs, swaggerUi } from "./config/swagger";

config();

const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json());

AppDataSource.initialize()
  .then(() => {
    console.log("âœ… Database connected successfully");
  })
  .catch((error) => {
    console.error("âŒ Error connecting to database:", error);
    process.exit(1);
  });

app.use("/appointments", appointmentRoutes);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));

app.get("/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`íº€ Server running on http://localhost:${PORT}`);
  console.log(`í³š Swagger docs: http://localhost:${PORT}/api-docs`);
});
