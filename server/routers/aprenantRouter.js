import  Express  from "express";

import {viewAprenantProfile,updateApprenantProfile,aprenantSessionHistory,
    getAvailableMentors,requestMentoring,filtreMentorsByDomain,
    filtreMentorsByPrice,filtreMentorsByRating,rateMentor, filtreMentorsByskill, filtreMentors, updateAprenantImage, 
    getMentor}
     from "../controllers/aprenantController.js"
     
import {aprenantAutorisation, generalAutorisation} from "../middelwares/jwt.js"
import { upload } from "../middelwares/multer.js"

export const aprenantRouter = Express.Router()


aprenantRouter.get("/me/:id", generalAutorisation, viewAprenantProfile)
aprenantRouter.put("/me/profile/:id",aprenantAutorisation,updateApprenantProfile)
aprenantRouter.put("/me/image/:id",aprenantAutorisation, upload.single("image"), updateAprenantImage)
aprenantRouter.get("/me/session/history/:id",aprenantAutorisation,aprenantSessionHistory)
aprenantRouter.get("/mentors",getAvailableMentors)
aprenantRouter.post("/mentors/request",aprenantAutorisation,requestMentoring)
aprenantRouter.get("/mentor/:id",aprenantAutorisation,getMentor)
aprenantRouter.get("/mentors/filter/domain",aprenantAutorisation,filtreMentorsByDomain)
aprenantRouter.get("/mentors/filter/skill",aprenantAutorisation,filtreMentorsByskill)
aprenantRouter.get("/mentors/filter/price",aprenantAutorisation,filtreMentorsByPrice)
aprenantRouter.get("/mentors/filter/",filtreMentors)
aprenantRouter.get("/mentors/filter/pricing",aprenantAutorisation,filtreMentorsByRating)
aprenantRouter.post("/rate-mentor",aprenantAutorisation,rateMentor)
