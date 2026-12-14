import express from "express";
import { getAllUsers, getSingleUser, updatedUser, deleteUser} from "../Controllers/userController.js"

const userRoutes = express.Router()

userRoutes.get("/",getAllUsers)
userRoutes.get("/:name",getSingleUser)
userRoutes.put("/:name",updatedUser)
userRoutes.delete("/:name",deleteUser)



export default userRoutes