const mongoose = require('mongoose')
const userModel = new mongoose.Schema(
    {
        mobile: Number
    },
    {
        timestamps: true
    }
)
module.exports = mongoose.model('user', userModel);