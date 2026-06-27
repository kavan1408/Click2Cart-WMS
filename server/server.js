import express from "express";

const app = express();
const port = 5000;

// Middleware to read JSON data
app.use(express.json());

// Custom middleware to show request activity
app.use((req, res, next) => {
  console.log(`${req.method} request received on ${req.url}`);
  next();
});

const users = [
  {
    username: "Admin",
    password: "admin@123",
    role: "Admin"
  },
  {
    username: "Manager",
    password: "manager@123",
    role: "Manager"
  },
  {
    username: "Employee",
    password: "employee@123",
    role: "Employee"
  }
];

let products = [
  {
    id: 1,
    name: "Laptop",
    stock: 45
  },
  {
    id: 2,
    name: "Barcode Scanner",
    stock: 12
  }
];

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to Click2Cart WMS Backend");
});

// GET users
app.get("/users", (req, res) => {
  res.json(users);
});

// POST login
app.post("/login", (req, res) => {
  const { username, password, role } = req.body;

  const user = users.find(
    (u) =>
      u.username === username &&
      u.password === password &&
      u.role === role
  );

  if (user) {
    res.json({
      success: true,
      message: "Login successful",
      username: user.username,
      role: user.role
    });
  } else {
    res.json({
      success: false,
      message: "Invalid Username, Password or Role"
    });
  }
});

// READ products
app.get("/products", (req, res) => {
  res.json(products);
});

// CREATE product
app.post("/products", (req, res) => {
  const { id, name, stock } = req.body;

  const newProduct = {
    id,
    name,
    stock
  };

  products.push(newProduct);

  res.json({
    success: true,
    message: "Product added successfully",
    products
  });
});

// UPDATE product stock
app.put("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const { stock } = req.body;

  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.json({
      success: false,
      message: "Product not found"
    });
  }

  product.stock = stock;

  res.json({
    success: true,
    message: "Product stock updated successfully",
    product
  });
});

// DELETE product
app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  const productIndex = products.findIndex((p) => p.id === id);

  if (productIndex === -1) {
    return res.json({
      success: false,
      message: "Product not found"
    });
  }

  products.splice(productIndex, 1);

  res.json({
    success: true,
    message: "Product deleted successfully",
    products
  });
});

app.listen(port, () => {
  console.log(`Click2Cart WMS Server is running on port ${port}`);
});