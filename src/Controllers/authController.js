import User from "../Model/user.js";


const signup = async (req,res)=>{
    try {
        const {name , email, password} = req.body
        
        let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

        if(!name){
             return res.status(400).json({
                status: "false",
                message: "Name is required for signup. Please enter your name."
            })
        }
        if(!email || !emailRegex.test(email)){
             return res.status(400).json({
                status: "false",
                message: "Email is required for signup. Please enter a valid email address."
            })
        }

        if(!password){
            return res.status(400).json({
                status: "false",
                message: "password is required for signup. Please enter your password."
            })
        }
        const data = {
            name: name,   
            email: email,
            password: password,
        }
        const user = new User(data)

        await user.save()

        return res.status(201).json({
            status:"true",
            message:"user Signup successfully!"
        })

    } catch (error) {
        res.status(400).json({
            status:"false",
            message: error.message,
        })
    }
}

export default signup