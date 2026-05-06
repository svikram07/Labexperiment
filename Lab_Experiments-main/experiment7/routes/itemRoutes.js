const express = require("express");
const router = express.Router();
let inventory = require("../data/inventory");

// GET all items
router.get("/", (req, res) => {
    res.json({
        message: "Items fetched successfully",
        data: inventory
    });
});

// GET single item
router.get("/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const item = inventory.find(i => i.id === id);

    if (!item) {
        return res.status(404).json({ message: "Item not found" });
    }

    res.json(item);
});

// POST add item
router.post("/", (req, res) => {
    const { name, quantity, price } = req.body;

    if (!name || !quantity || !price) {
        return res.status(400).json({ message: "All fields required" });
    }

    const newItem = {
        id: inventory.length + 1,
        name,
        quantity,
        price
    };

    inventory.push(newItem);

    res.status(201).json({
        message: "Item added successfully",
        data: newItem
    });
});

// PUT update item
router.put("/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const item = inventory.find(i => i.id === id);

    if (!item) {
        return res.status(404).json({ message: "Item not found" });
    }

    const { name, quantity, price } = req.body;

    if (name) item.name = name;
    if (quantity) item.quantity = quantity;
    if (price) item.price = price;

    res.json({
        message: "Item updated successfully",
        data: item
    });
});

// DELETE item
router.delete("/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const index = inventory.findIndex(i => i.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Item not found" });
    }

    inventory.splice(index, 1);

    res.json({ message: "Item deleted successfully" });
});

module.exports = router;