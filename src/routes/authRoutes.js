import express from "express";
import signup from "../Controllers/authController.js"

const authRoutes = express.Router()

authRoutes.post("/signup",signup)

export default authRoutes