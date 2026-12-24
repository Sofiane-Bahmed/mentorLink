import Express  from "express";

import {sendMessage,messages, getConversations, markAsRead, deleteMessage} from "../controllers/messageController.js"
import { generalAutorisation } from "../middelwares/jwt.js";



export const messageRouter = Express.Router()

messageRouter.post("/send", generalAutorisation, sendMessage)
messageRouter.get("/", generalAutorisation, messages)
messageRouter.get("/conversations/:userId", generalAutorisation, getConversations)
messageRouter.post("/mark-as-read", generalAutorisation, markAsRead)
messageRouter.delete("/delete", generalAutorisation, deleteMessage)

