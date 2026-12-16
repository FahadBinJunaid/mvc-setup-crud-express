import express, { json } from "express"
import authRoutes from "./routes/authRoutes.js"
import userRoutes from "./routes/userRoutes.js"
import ConnectDB from "./DB/db.js"
import dotenv from "dotenv"
import errorHandler from "./Middleware/errorHandlerMiddleware.js"


dotenv.config()

const app = express()
const PORT = process.env.PORT || 5500

app.use(json())

app.get('/api/health', (req, res) => {
   res.status(200).json({
            status: "true",
            message: "Api health is good"
        })
})

app.use("/api/auth", authRoutes)
app.use("/api/users", userRoutes)
app.use(errorHandler)

const startServer = async ()=>{
    try {
        await ConnectDB()

        app.listen(PORT,(req,res)=>{
            console.log(`API is working on http://localhost:${PORT}`)
        })
    } catch (error) {
         console.log("Server startup failed:", error.message);
    }
}

startServer()