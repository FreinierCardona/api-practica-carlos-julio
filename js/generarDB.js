const fs = require("fs");
const path = require("path");

// Rutas correctas usando __dirname
const productsPath = path.join(__dirname, "../json/products.json");
const usersPath = path.join(__dirname, "../json/users.json");
const postsPath = path.join(__dirname, "../json/posts.json");
const cartsPath = path.join(__dirname, "../json/carts.json");

// Leer archivos
const products = JSON.parse(fs.readFileSync(productsPath));
const users = JSON.parse(fs.readFileSync(usersPath));
const posts = JSON.parse(fs.readFileSync(postsPath));
const carts = JSON.parse(fs.readFileSync(cartsPath));

// Construir db.json
const db = {
  products: products.products || products,
  users: users.users || users,
  posts: posts.posts || posts,
  carts: carts.carts || carts
};

// Guardar db.json en la raíz
const dbPath = path.join(__dirname, "../db.json");
fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));

console.log("db.json creado correctamente");