
import type{Express ,Request,Response }from "express"
import express from "express"


 const bootStrap=():void=>{

const app:Express = express()



//routing
app.get("/",(req:Request,res:Response)=>{
    res.json({message: `wolcom the appcation socail develor eng karas`});
})

app.all("{*dummy}",(req:Request,res:Response)=>{
res.json({message:"In _vaild Routing app"})
})
app.listen(3000,()=>{
    console.log("Server is Runing");    
})
    
}

export default bootStrap