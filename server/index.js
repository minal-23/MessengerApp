import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import authRoutes from "./route/AuthRoute.js";
dotenv.config();
const app=express();
const port=process.env.PORT || 3001;
const dbURL=process.env.DATABASE_URL;
//origin->from where requesing will be made , can have multiple origin say admin/client servers
//methods->allowed http methods
//credentials-> true to enable cookies
app.use(cors({
    origin : [process.env.ORIGIN],
    methods: ["GET","PUT","POST","DELETE","PATCH"],
    credentials : true
}))
//to get cookies from frontend
app.use(cookieParser());
//body in json format-> paylosd 
app.use(express.json());
const server=app.listen(port,()=>{
    console.log("heeeyyyyyy started server");
})
app.use('/api/auth',authRoutes);
mongoose.connect(dbURL).then(()=>console.log('DB Connection Success')).catch((err)=>{
    console.log(`Could not connect ${err.message}`);
})