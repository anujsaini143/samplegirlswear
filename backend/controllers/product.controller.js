const productModel = require("../models/product.model");

const controllerProduct = {
    createProduct: async (req, res) => {
        try {
            const { title, price, oldprice, discount, rating, desc, category } = req.body;
            const image = req.files?.image?.[0]?.filename;
            const image2 = req.files?.image2?.[0]?.filename;
            if (!image || !image2) {
             return   res.status(400).json({ message: "Both images are Required" })
            }
            const newProducts = new productModel({ title, price, oldprice, discount, category, rating, desc, image, image2 })
            await newProducts.save();
            res.status(200).json({ message: "Product Success", newProducts })
            // console.log("req body", req.body)
            // console.log("req files", req.files)
        } catch (err) {
            res.status(500).json({ message: "Internal Server Error" })
            console.log("backend error", err)
        }
    },
    getAllProducts: async (req, res) => {
        try {
            const category = req.query.category;
            const filter = category ? { category } : {};
            const products = await productModel.find(filter).sort({ createdAt: -1 });
            res.json(products);
        } catch (err) {
            res.status(500).json({ message: "Internal Server Error" })
        }
    },
    getProductById: async (req, res) => {
        try {
            const productId = await productModel.findById(req.params.id);
            if (!productId) {
                return res.json(400).json({ message: "Product id not found" })
            }
            res.json(productId);
        } catch (err) {
            res.status(500).json({ message: "Internal Server Error" })
        }
    },
    updateProduct: async (req, res) => {
        try {
            const updates = req.body;
            if (req.files?.image?.[0]?.filename) {
                updates.image = req.files.image[0].filename;
            }
            if (req.files?.image2?.[0]?.filename) {
                updates.image2 = req.files.image2[0].filename
            }
            const product = await productModel.findByIdAndUpdate(req.params.id, updates, { new: true })
            if (!product) {
                return res.status(400).json({ message: "Product not update" })
            }
            res.json({ message: "Update", product })
        } catch (err) {
            res.status(500).json({ message: "Internal Server Error" })
        }
    },
    deleteProduct: async (req, res) => {
        try {
            const deleted = await productModel.findByIdAndDelete(req.params.id);
            if (!deleted) {
                return res.status(400).json({ message: "Product id not Found" })
            }
            res.json({ message: "Product deletd" })
        } catch (err) {
            res.status(500).json({ message: "Intrnal Server Error" })
        }
    }
}
module.exports = controllerProduct;