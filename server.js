const express = require("express");
require("dotenv").config();
const app = express();
const path = require("path");


const routes = require("./src/routes");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

app.use("/api", routes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Servidor ejecutándose en puerto:", PORT);
});
