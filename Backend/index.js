import express from "express";
import dotenv from "dotenv";
import db from "./src/db/config.js";
import cookieParser from "cookie-parser";

const app = express();
dotenv.config();

const PORT = process.env.PORT || 4000;

app.use(express.json());
app.use(cookieParser());

db().then(() => {
    app.listen(PORT, () => {
        console.log(`Server Running on port : ${PORT}`)
    });
});