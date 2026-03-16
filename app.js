const express = require('express');
const db = require('better-sqlite3')(':memory:');
const app = express();

db.exec("CREATE TABLE productos (id INTEGER PRIMARY KEY, nombre TEXT, stock INTEGER, precio REAL)");
db.prepare("INSERT INTO productos (nombre, stock, precio) VALUES (?,?,?), (?,?,?), (?,?,?)")
  .run('Teclado', 25, 450, 'Mouse', 40, 200, 'Monitor', 10, 1500);

app.get('/productos', (req, res) => {
    res.json(db.prepare("SELECT * FROM productos").all());
});

app.get('/productos/:id', (req, res) => {
    const p = db.prepare("SELECT * FROM productos WHERE id = ?").get(req.params.id);
    p ? res.json(p) : res.status(404).json({mensaje: "Producto no encontrado"});
});

app.listen(3000);