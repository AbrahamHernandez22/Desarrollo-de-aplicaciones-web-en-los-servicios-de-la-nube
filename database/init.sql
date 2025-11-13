CREATE TABLE productos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100),
  precio DECIMAL(10,2)
);

INSERT INTO productos (nombre, precio)
VALUES 
  ('Coca Cola 600ml', 18),
  ('Pepsi 600ml', 17),
  ('Gansito', 14);
