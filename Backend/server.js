const express = require("express");
const cors = require("cors");
const database = require("./config/dataBase")
const app = express();
const port = 5000;
app.use(cors)
app.use(express.json());
app.get("/", (req, res) => { res.send("Bienvenue sur le serveur Express !"); });
app.listen(port, () => { console.log(`Serveur démarré sur http://localhost:${port}`) })