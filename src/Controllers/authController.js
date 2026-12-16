import User from "../Model/user.js";
import jwt from "jsonwebtoken";

const signup = async (req, res, next) => {
    try {
        const { name, email, password } = req.body

        let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

        if (!name) {
            throw new Error("Name is required for signup. Please enter your name.")
        }
        if (!email || !emailRegex.test(email)) {
            throw new Error("Email is required for signup. Please enter a valid email address.")

        }

        if (!password) {
            throw new Error("password is required for signup. Please enter your password.")
        }
        const data = {
            name: name,
            email: email,
            password: password,
        }
        const user = new User(data)

        await user.save()

        return res.status(201).json({
            status: "true",
            message: "user Signup successfully!"
        })

    } catch (error) {
        next(error)
    }
}


const login = async (req, res, next) => {
    try {
        const { email, password } = req.body

        let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

        if (!email || !emailRegex.test(email)) {
            throw new Error("Email is required for signup. Please enter a valid email address.")
        }

        if (!password) {
            throw new Error("password is required for signup. Please enter your password.")
        }

        const user = await User.findOne({ email: email })

        if (!user) {
            throw new Error("User Not Found")
        }

        if (user) {
            if (user.password != password) {
                throw new Error("invalid password");
            }
        }

        const token = jwt.sign(
            { id: user._id, email: user.email },
            process.env.JWT_SECRET_KEY,
            { expiresIn: process.env.EXPIRES_IN }
        )

        return res.status(200).json({
            status: "true",
            message: "Login successfully",
            token: token
        })

    } catch (error) {
        next(error)
    }
}

export { signup, login };