import  Express  from "express";

import {acceptMentorshipRequest,rejectMentorshipRequest,
    mentorshipRequests,
    mentorshipRequestsApreant,
    mentorshipRequest,
    getMentorshipRequestById} 
    from "../controllers/mentorshipRequestController.js"

import {aprenantAutorisation, mentorAutorisation} from "../middelwares/jwt.js"   

export const mentorshipRequestRouter  = Express.Router()

mentorshipRequestRouter.post("/create", aprenantAutorisation, mentorshipRequest)
mentorshipRequestRouter.post("/accept",mentorAutorisation,acceptMentorshipRequest)
mentorshipRequestRouter.put("/reject",mentorAutorisation,rejectMentorshipRequest)
mentorshipRequestRouter.get("/:id",mentorAutorisation,mentorshipRequests)
mentorshipRequestRouter.get("/aprenant/:id",aprenantAutorisation,mentorshipRequestsApreant)
mentorshipRequestRouter.get("/:requestId", getMentorshipRequestById)
