

const express = require('express');
const Product = require('../models/Product');
const router = express.Router();

// GET all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find().sort({ id: 1 });
    res.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ message: 'Error fetching products' });
  }
});

// POST new product
router.post('/', async (req, res) => {
  try {
    const { name, category, price, stock, status, image, description } = req.body;
    
    // Get the highest id
    const lastProduct = await Product.findOne().sort({ id: -1 });
    const newId = lastProduct ? lastProduct.id + 1 : 1;
    
    const product = new Product({
      id: newId,
      name,
      category,
      price: parseFloat(price),
      stock: parseInt(stock),
      status: status || 'active',
      image: image || 'https://images.unsplash.com/photo-1550745165-9bc0b252726f',
      description,
      lastUpdated: new Date().toISOString().split('T')[0]
    });

    await product.save();
    res.json({ 
      message: 'Product added successfully',
      product 
    });
  } catch (error) {
    console.error('Error adding product:', error);
    res.status(500).json({ 
      message: 'Error adding product',
      error: error.message 
    });
  }
});

// PUT update product
router.put('/:id', async (req, res) => {
  try {
    const { name, category, price, stock, status, image, description } = req.body;
    
    const product = await Product.findOneAndUpdate(
      { id: Number(req.params.id) },
      {
        name,
        category,
        price: parseFloat(price),
        stock: parseInt(stock),
        status,
        image,
        description,
        lastUpdated: new Date().toISOString().split('T')[0]
      },
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json({ 
      message: 'Product updated successfully',
      product 
    });
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ 
      message: 'Error updating product',
      error: error.message 
    });
  }
});

//GET product by numeric ID
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findOne({ id: Number(req.params.id) });

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ message: 'Error fetching product' });
  }
});
// DELETE product
router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findOneAndDelete({ 
      id: Number(req.params.id) 
    });

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json({ 
      message: 'Product deleted successfully',
      product 
    });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ 
      message: 'Error deleting product',
      error: error.message 
    });
  }
});

module.exports = router;