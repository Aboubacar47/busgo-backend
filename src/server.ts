import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import routes from "./route/route";
import { DBConnect } from "./db/mongo";
import path from "path";

dotenv.config()

console.log("GMAIL_USER:", process.env.GMAIL_USER);
console.log("GMAIL_APP_PASS:", process.env.GMAIL_APP_PASS);

const app  = express()

app.use(express.json())

app.use(cors())

app.use(DBConnect)

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api", routes)

app.get("/", (req, res) => {
    return res.json("Serveur bien démarré")
})

app.listen(3000, () => console.log("serveur en marche sur 3000"))

export default app;