import mongoose from "mongoose";

const connectDB = async()=>{
    try {
        await mongoose.connect(process.env.MOONGO_URI)
        console.log("DB Connected!")    
    } catch (error) {
        console.log(`DB Connection Error -> ${error.message}`)
    }
}

export default connectDB