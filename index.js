const express = require("express");
const path = require("path");

const app = express();

// Le decimos a Express que sirva todos los archivos estáticos de la carpeta "public"
app.use(express.static(path.join(__dirname, "public")));

app.listen(3000, () => {
    console.log("Servidor iniciado en http://localhost:3000");
});