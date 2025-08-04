const mongoose = require('mongoose');
require('dotenv').config();

exports.dbconnect = () => {
    mongoose.connect(process.env.MONGO_URI)
        .then(() => console.log("MongoDb Connected to Sudhati DB"))
        .catch((err) => console.log("mongodb connection error", err.message))
}