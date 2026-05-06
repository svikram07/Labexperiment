const express = require("express");
const app = express();
const PORT = 3000;

const itemRoutes = require("./routes/itemRoutes");
const logger = require("./middleware/logger");

// Middleware
app.use(express.json());
app.use(logger);

// Routes
app.use("/items", itemRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});