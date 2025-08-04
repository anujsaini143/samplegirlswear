const mongoose = require('mongoose');
const productModel = new mongoose.Schema(
    {
        title: { type: String, required: true },
        price: { type: String, required: true },
        oldprice: { type: String, default: 0 },
        discount: { type: String, default: 0 },
        rating: { type: Number, default: 0 },
        image: { type: String, required: true },
        image2: { type: String },
        desc: { type: String },
        category: {
            type: String,
            required: true,
            enum: ["Saree", "SilkSaree", "Kurti", "Accessories", "SharkTankSale"]
        },
    },
    {
        timestamps: true
    }
)
module.exports = mongoose.model('Product', productModel)