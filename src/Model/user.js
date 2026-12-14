import mongoose from "mongoose";


const userscheme = mongoose.Schema({
    name:{
        required: true,
        type:String,
    },
    email: {
        required: true,
        type: String,
        unique: true
    },
    password: {
        required: true,
        type: String,
        minLength: [6,"Password must be at least 6 characters long"]
    }
})

const User = mongoose.model("User",userscheme);

export default User