import {Router} from "express";
import { registerUser, loginUser } from "../controllers/Auth.controllers.js";

const router=Router();

//Register User
router.post("/register",registerUser);

//Login User
router.post("/login",loginUser);


export default router;