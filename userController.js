const UserModel = require("../models/userModel"); // adjust path if needed

const addUser = async (req, res) => {
    try {
        const user = new UserModel(req.body);
        const response = await user.save();

        const apiData = {
            success: true,
            message: "User added!",
            data: response
        };

        res.status(201).send(apiData);
    } catch (error) {
        res.status(500).send({
            success: false,
            message: "Error adding user",
            error: error.message
        });
    }
};

const listUser = async (req, res) => {
    try {
        const response = await UserModel.find({});
        const apiData = {
            success: true,
            message: "User list fetched!",
            data: response
        };
        console.log(response, "<---list")
        res.status(201).send(apiData);
    } catch (error) {
        res.status(500).send({
            success: false,
            message: "Error fetching user",
            error: error.message
        });
    }
};

const getUserById = async (req, res) => {
    try {
        const userId = req.params.id;
        console.log(userId, "<__user id")
        const response = await UserModel.findOne({
            _id: userId
        });

        if (!response) {
            return res.status(404).send({
                success: false,
                message: "User not found"
            });
        }
        const apiData = {
            success: true,
            message: "User list fetched!",
            data: response
        };
        console.log(response, "<---list")
        res.status(201).send(apiData);
    } catch (error) {
        res.status(500).send({
            success: false,
            message: "Error fetching user",
            error: error.message
        });
    }
};


const updateUser = async (req, res) => {
    try {
        const userId = req.params.id;

        const updateData = { ...req.body };
        delete updateData._id;

        console.log(userId, "<__user id");

        const response = await UserModel.findByIdAndUpdate(
            userId,
            updateData,
            {
                new: true,
                runValidators: true
            }
        );

        if (!response) {
            return res.status(404).send({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).send({
            success: true,
            message: "User updated successfully!",
            data: response
        });

    } catch (error) {
        res.status(500).send({
            success: false,
            message: "Error updating user",
            error: error.message
        });
    }
};

module.exports = { addUser, listUser, getUserById, updateUser };