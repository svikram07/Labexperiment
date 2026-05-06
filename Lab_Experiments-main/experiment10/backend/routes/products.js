const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Seed some initial products if none exist
const seedProducts = async () => {
  const count = await Product.countDocuments();
  if (count === 0) {
    await Product.insertMany([
      {
        name: 'Premium Wireless Headphones',
        description: 'Immerse yourself in pure sound with active noise cancellation and 40-hour battery life.',
        price: 14999.00,
        imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80'
      },
      {
        name: 'Signature Series Smartwatch',
        description: 'Track your fitness, sleep, and heart rate with elegance and style.',
        price: 12499.00,
        imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80'
      },
      {
        name: 'Ultra Portable Bluetooth Speaker',
        description: 'Crystal clear audio in a compact, waterproof design perfect for any adventure.',
        price: 4999.00,
        imageUrl: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80'
      },
      {
        name: 'Designer Laptop Backpack',
        description: 'Sophisticated design meets maximum utility with dedicated tech compartments.',
        price: 2999.00,
        imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80'
      },
      {
        name: 'Mechanical Gaming Keyboard',
        description: 'Customizable RGB lighting and tactile mechanical switches for ultimate performance.',
        price: 7999.00,
        imageUrl: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800&q=80'
      },
      {
        name: 'Minimalist Leather Wallet',
        description: 'Handcrafted premium leather wallet with RFID protection and slim profile.',
        price: 1999.00,
        imageUrl: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&q=80'
      }
    ]);
    console.log('Database seeded with premium products in INR');
  }
};

seedProducts();

// @route   GET api/products
// @desc    Get all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/products/:id
// @desc    Get product by ID
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ msg: 'Product not found' });
    }
    res.json(product);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Product not found' });
    }
    res.status(500).send('Server Error');
  }
});

module.exports = router;
