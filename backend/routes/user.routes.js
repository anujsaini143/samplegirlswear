const express = require('express')
const userRouter = express.Router();
const { getAlluser, createUser } = require('../controllers/user.controller')
userRouter.get(
    "/", getAlluser
)
userRouter.post(
    "/", createUser
)
module.exports = userRouter;