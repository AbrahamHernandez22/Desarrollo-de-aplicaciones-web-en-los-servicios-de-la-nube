const express = require("express");
const router = express.Router();
const C = require("./controllers");

router.get("/productos", C.obtenerTodos);
router.get("/productos/:id", C.obtenerUno);
router.post("/productos", C.crear);
router.put("/productos/:id", C.editar);
router.delete("/productos/:id", C.eliminar);

module.exports = router;
