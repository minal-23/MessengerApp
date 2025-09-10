import { Router } from "express";
import { login, signup } from "../controller/AuthController.js";

const authRoutes=Router();
authRoutes.post("/signup",signup)//mapping signup endpoint to 
authRoutes.post("/login",login)
export default authRoutes;
//like controller layer mapping the endpoint to those particular functions