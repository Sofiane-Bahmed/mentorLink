import  Express  from "express";
import  {adminAutorisation}  from "../middelwares/jwt.js";
import  {register,logIn,logOut,updateUser, users,
        deleteUsers, user, deleteUser  }
            from "../controllers/userController.js";



export const userRouter = Express.Router()

userRouter.post("/registration",register)
userRouter.post("/login",logIn )
userRouter.get("/logout",logOut )
userRouter.patch("/:id",adminAutorisation,updateUser )
userRouter.get("/",users )
userRouter.get("/:id",adminAutorisation, user )
userRouter.delete("/",adminAutorisation,deleteUsers )
userRouter.delete("/:id",adminAutorisation, deleteUser )