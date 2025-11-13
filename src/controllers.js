const db = require("./db");

module.exports = {
  obtenerTodos(req, res) {
    db.query("SELECT * FROM productos", (err, rows) => {
      if (err) return res.status(500).json(err);
      return res.json(rows);
    });
  },

  obtenerUno(req, res) {
    const { id } = req.params;
    db.query("SELECT * FROM productos WHERE id = ?", [id], (err, rows) => {
      if (err) return res.status(500).json(err);
      return res.json(rows[0]);
    });
  },

  crear(req, res) {
    const { nombre, precio } = req.body;
    db.query(
      "INSERT INTO productos (nombre, precio) VALUES (?, ?)",
      [nombre, precio],
      (err) => {
        if (err) return res.status(500).json(err);
        return res.json({ mensaje: "Producto creado" });
      }
    );
  },

  editar(req, res) {
    const { id } = req.params;
    const { nombre, precio } = req.body;

    db.query(
      "UPDATE productos SET nombre = ?, precio = ? WHERE id = ?",
      [nombre, precio, id],
      (err) => {
        if (err) return res.status(500).json(err);
        return res.json({ mensaje: "Producto actualizado" });
      }
    );
  },

  eliminar(req, res) {
    const { id } = req.params;

    db.query("DELETE FROM productos WHERE id = ?", [id], (err) => {
      if (err) return res.status(500).json(err);
      return res.json({ mensaje: "Producto eliminado" });
    });
  }
};
