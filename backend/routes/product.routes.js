const express = require('express');
const router = express.Router();
const { createProduct, getAllProducts, deleteProduct, getProductById, updateProduct } = require('../controllers/product.controller');
const upload = require('../middleware/multer');

router.post(
    "/", upload.fields([{ name: 'image', maxCount: 1 }, { name: 'image2', maxCount: 1 }]), createProduct
)
router.get(
    "/", getAllProducts
)
router.get(
    "/:id", getProductById
)
router.put(
    "/:id", upload.fields([{ name: "image", maxCount: 1 }, { name: "image2", maxCount: 1 }]), updateProduct
)
router.delete(
    "/:id", deleteProduct
)
module.exports = router;