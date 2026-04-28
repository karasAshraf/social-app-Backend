import {resolve} from "node:path"
import { config } from "dotenv"
config({path:resolve("./config/.env.development")})



import type{Express ,Request,Response }from "express"
import express from "express"
// import path from "node:path"
 import { authRouter ,userRouter ,postRouter} from "./modules"

//***********socketIo************** */

//router modules

import cors from "cors"
import helmet from "helmet"

import {rateLimit}from "express-rate-limit"
import { globalErrorHandaling } from "./utils/respons/err.respons"
import connectDB from "./DB/connections.DB"
import { intialiaze } from "./gatway/gatway.socketConnection"



const rateLimiter=rateLimit({
  windowMs:60*6000,
  limit:2000,
  message:"Too many requste trin agin please" ,
  statusCode:229 
})


 const bootStrap= async():Promise<void>=>{

const port =process.env.PORT ||5000


const app:Express = express()
// قم بتعطيل app.use(cors(),) الحالية
app.use(cors({
    origin: ['http://127.0.0.1:5500', 'http://localhost:5500'], // السماح لمصدر الفرونت إند
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'], // تحديد الـ Headers المسموح بها (مهم للتوكن)
    credentials: true
}));
app.use(express.json())
app.use(helmet())
app.use(rateLimiter)
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));
//connection DB
await connectDB()

//sub routing
app.use("/auth",authRouter)
app.use("/users",userRouter)
app.use("/posts",postRouter)
//routing
app.get("/",(req:Request,res:Response)=>{
   return res.json({message: `wolcom the appcation ${process.env.APPLCATION} develor eng karas`});
})


app.all("{*dummy}",(req:Request,res:Response)=>{
return res.json({message:"In _vaild Routing app"})
})



//global err 
app.use(globalErrorHandaling)
 

const httpServer= app.listen(port,()=>{
    console.log(`Server is Runing ${port}`);    
})
intialiaze(httpServer)



   
}

export default bootStrap