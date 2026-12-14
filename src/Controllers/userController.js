import User from "../Model/user.js";


const getSingleUser = async (req, res) => {
    try {
        const name = req.params.name

        const user = await User.findOne({ name: name });

        if (!user) {
            return res.status(404).json({
                status: "false",
                message: "User not found"
            });
        }

        return res.status(200).json({
            status: "true",
            message: "User fetched successfully!",
            data: user
        });

    } catch (error) {
        return res.status(400).json({
            status: "false",
            message: error.message
        });
    }
}

const getAllUsers = async (req, res) => {
    try {
        const user = await User.find()

        return res.status(200).json({
            status: "true",
            message: "fetch user successfully!",
            data: user
        });

    } catch (error) {
        return res.status(400).json({
            status: false,
            message: error.message,
        });
    }
}

const updatedUser = async (req, res) => {
    try {
        const nameP = req.params.name

        const { name ,email, password } = req.body

        const user = await User.findOne({ name: nameP })

        if (!user) {
            return res.status(404).json({
                status: "false",
                message: "User not found"
            });
        }
        user.name = name || user.name
        user.email = email || user.email
        user.password = password || user.password

        await user.save()


        return res.status(200).json({
            status: true,
            message: "User updated successfully!",
            data: user
        });

    } catch (error) {
        return res.status(400).json({
            status: false,
            message: error.message
        });
    }
}

const deleteUser = async (req, res) => {

    try {

        const name = req.params.name

        const user = await User.findOneAndDelete({ name: name })

        if (!user) {
            return res.status(404).json({
                status: "false",
                message: "User not found"
            });
        }

        return res.status(200).json({
            status: true,
            message: "User deleted successfully!",
            data: user
        });

    } catch (error) {
        return res.status(400).json({
            status: false,
            message: error.message
        });
    }
}


export { getAllUsers, getSingleUser, updatedUser, deleteUser };