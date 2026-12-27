import  Express  from "express";
import  {adminAutorisation}  from "../middelwares/jwt.js";
import  {register,logIn,logOut,updateUser, getAllUsers,
        deleteAllUsers, getAnUser, deleteAnUser  }
            from "../controllers/userController.js";



export const userRouter = Express.Router()

userRouter.post("/registration",register)
userRouter.post("/login",logIn )
userRouter.get("/logout",logOut )
userRouter.patch("/:id",adminAutorisation,updateUser )
userRouter.get("/",getAllUsers )
userRouter.get("/:id",adminAutorisation, getAnUser )
userRouter.delete("/",adminAutorisation,deleteAllUsers )
userRouter.delete("/:id",adminAutorisation, deleteAnUser )