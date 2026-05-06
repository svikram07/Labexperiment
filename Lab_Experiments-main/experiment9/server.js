// Import packages
const express = require("express");
const { Pool } = require("pg");
const cors = require("cors");

const app = express();
const port = 3000;

// Middleware
app.use(express.json());
app.use(cors());

// PostgreSQL Connection
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "company",
  password: "your_password", // change this
  port: 5432,
});

// CREATE
app.post("/employees", async (req, res) => {
  try {
    const { name, position, salary } = req.body;

    const result = await pool.query(
      "INSERT INTO employees (name, position, salary) VALUES ($1, $2, $3) RETURNING *",
      [name, position, salary]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// READ ALL
app.get("/employees", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM employees");
    res.json(result.rows);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// READ ONE
app.get("/employees/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const result = await pool.query(
      "SELECT * FROM employees WHERE id = $1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).send("Employee not found");
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// UPDATE
app.put("/employees/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { name, position, salary } = req.body;

    const result = await pool.query(
      "UPDATE employees SET name=$1, position=$2, salary=$3 WHERE id=$4 RETURNING *",
      [name, position, salary, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).send("Employee not found");
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// DELETE
app.delete("/employees/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const result = await pool.query(
      "DELETE FROM employees WHERE id=$1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).send("Employee not found");
    }

    res.send("Deleted successfully");
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// ROOT
app.get("/", (req, res) => {
  res.send("Employee API running...");
});

// START SERVER
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});