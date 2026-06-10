import Product from '../models/Product.js';
import { Op } from 'sequelize';

// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
export const getProducts = async (req, res) => {
  try {
    let whereClause = {};

    if (req.query.keyword) {
      whereClause.name = {
        [Op.like]: `%${req.query.keyword}%`
      };
    }
    
    if (req.query.category) {
      whereClause.category = req.query.category;
    }

    const products = await Product.findAll({ where: whereClause });
    const formattedProducts = products.map(p => {
      const data = p.toJSON();
      data._id = data.id;
      // Ensure image URLs are absolute so the frontend can load them directly
      if (data.image && data.image.startsWith('/images')) {
        // Encode the image path to escape spaces and special characters
        data.image = `${req.protocol}://${req.get('host')}${encodeURI(data.image)}`;
      }
      return data;
    });
    res.json(formattedProducts);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (product) {
      const data = product.toJSON();
      data._id = data.id;
      if (data.image && data.image.startsWith('/images')) {
        // Encode the image path to escape spaces and special characters
        data.image = `${req.protocol}://${req.get('host')}${encodeURI(data.image)}`;
      }
      res.json(data);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
export const createProduct = async (req, res) => {
  try {
    const product = await Product.create({
      name: 'Sample name',
      price: 0,
      image: '/images/sample.jpg',
      category: 'Sample category',
      description: 'Sample description',
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
export const updateProduct = async (req, res) => {
  try {
    const { name, price, description, image, category } = req.body;

    const product = await Product.findByPk(req.params.id);

    if (product) {
      product.name = name;
      product.price = price;
      product.description = description;
      product.image = image;
      product.category = category;

      await product.save();
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (product) {
      await product.destroy();
      res.json({ message: 'Product removed' });
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};
