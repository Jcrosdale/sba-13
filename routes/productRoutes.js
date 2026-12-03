const router = require('express').Router();
const Product = require('../models/Product');

// POST /api/products (Create a product)
router.post('/', async (req, res) => {
    try {
        // Creates a new product based on the req.body.
        const product = await Product.create(req.body);
        // Responds with the newly created product and a 201 status code.
        res.status(201).json(product);
    } catch (err) {
        // If validation fails, it should return a 400 status code with a descriptive error message.
        res.status(400).json({
            message: 'Validation failed.',
            errror: err.message
        });

    }
});

// GET /api/products/:id (Read a Single Product)
router.get('/:id', async (req, res) => {
    try {
        // Retrieves a single product by its _id
        const products = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: 'Product not found.'
            });
        }
        // If the product is found, responds with the product object.
        res.json(products);
    } catch (err) {
        // If no product is found, responds with a 404 status code.
        res.status(404).json({
            message: 'Invalid product ID.',
            error: err.message
        });
    }
})

// PUT /api/products/:id (Update a Product)
router.put('/:id', async(req, res) => {
    try {
        // Updates a product by its _id with the data from req.body.
        // Responds with the updated product data (use the { new: true } option).
        const products = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });

        if (!products) {
            return res.status(404).json({
                message: 'Product not found.'
            });
        }

        res.json(products);
    } catch(err) {
        // If no product is found to update, responds with a 404 status code.
        res.status(404).json({
            message: 'Unable to update product.',
            error: err.message
        });
    }
});

// DELETE /api/products/:id (Delete a Product)
router.delete('/:id', async(req, res) => {
    try {
        // Deletes a product by its _id.
        const products = await Product.findByIdAndDelete(req.params.id);

        if (!products) {
            return res.status(404).json({
                message: 'Product not found.'
            });
        }
        // If successful, responds with a success message.
        res.json({ message: 'Product successfully deleted.' });
    } catch(err) {
        // If no product is found to delete, responds with a 404 status code.
        res.status(404).json({
            message: 'Unable to delete product.',
            error: err.message
        });
    }
})

// GET /api/products (Read All Products with Advanced Querying)
router.get('/api/products', async(req, res) => {
    try {
        const {
            // page & limit: For pagination (defaulting to page 1, limit 10).
            category, minPrice, maxPrice, sortBy, page = 1, limit = 10
        } = req.query;

        // Filter
        const filter = {};

        // Sort
        const sort = {};
        // price_asc for ascending
        if (sortBy === 'price_asc') sort.price = 1;
        // price_desc for descending price.
        if (sortBy === 'price_desc') sort.price = -1;

        const products = await Product.find(filter)
            .sort(sort)
            .limit(limit);

        // Respond with an array of the resulting products.
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: 'Unable to display list of products', error: err.message })
    }
});
