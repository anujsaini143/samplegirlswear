const userModels = require("../models/user.models");

const controllerUser = {
    createUser: async (req, res) => {
        try {
            const { mobile } = req.body;
            if (!mobile) {
                return res.status(400).json({ message: "User Not Found" })
            }
            const User = new userModels({ mobile })
            await User.save();
            res.status(200).json({ message: "User Success", User })
        } catch (err) {
            res.status(500).json({ message: "Internal Server Error" })
        }
    },
    getAlluser: async (req, res) => {
        try {
            const Users = await userModels.find()
            res.json(Users)
        } catch (err) {
            res.status(500).json({ message: "INternal server error" })
        }
    }
}
module.exports = controllerUser;