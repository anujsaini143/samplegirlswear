const fs = require('fs');
const path = require('path');
const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose');
const router = require('./routes/product.routes');
const userRouter = require('./routes/user.routes');
const { dbconnect } = require('./config/database');
const homeRouter = require('./routes/home.router');
// require("dotenv").config(); env file ko import krna ka tarika ha ya
dbconnect()
const app = express();
app.use(cors({
    origin: '*'
}));
app.use(express.json());

if (!fs.existsSync("uploads")) fs.mkdirSync("uploads");
// start static file
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes

app.use('/api/products', router)
app.use("/api/user", userRouter)
app.use('/api/home', homeRouter)

// mongoose.connect('mongodb://localhost:27017', { dbName: "itemgirls" })
//     .then(() => console.log("MongoDb Connected"))
//     .catch((err) => console.log("MongoDb Error", err.message))
const PORT = 5000;
app.listen(PORT, () => console.log(`Server Running in http://localhost:${PORT}`))