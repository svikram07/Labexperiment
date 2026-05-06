// Import packages
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/productDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));


// Schema
const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  category: String
});

// Model
const Product = mongoose.model("Product", productSchema);

// CREATE (POST)
app.post("/products", async (req, res) => {
  try {
    const product = new Product(req.body);
    const saved = await product.save();
    res.send(saved);
  } catch (err) {
    res.status(500).send(err);
  }
});

// READ ALL (GET)
app.get("/products", async (req, res) => {
  const products = await Product.find();
  res.send(products);
});

// READ ONE (GET by ID)
app.get("/products/:id", async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.send(product);
});

// UPDATE (PUT)
app.put("/products/:id", async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.send(updated);
  } catch (err) {
    res.status(500).send(err);
  }
});

// DELETE (DELETE)
app.delete("/products/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.send("Deleted successfully");
  } catch (err) {
    res.status(500).send(err);
  }
});

// Server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});