import express from "express";
import dotenv from "dotenv";
import db from "./src/db/config.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./src/config/swagger.js";
import userRoute from "./src/routes/userRoutes.js"
import taskRoute from "./src/routes/taskRoutes.js";

const app = express();
dotenv.config();

const PORT = process.env.PORT || 4000;

app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: "http://localhost:4200",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/api/auth", userRoute);
app.use("/api/tasks", taskRoute);

db().then(() => {
    app.listen(PORT, () => {
        console.log(`Server Running on port : ${PORT}`)
    });
});