import {ISayHiDto} from "./chat.Dto"
import { Request,Response } from "express"
  
export class ChatService{
constructor(){}

//restApi
getChat=async(req:Request,res:Response)=>{

    return res.status(200).json({message:"Done"})
}



//io
sayHi=({message,socket,callBack}:ISayHiDto)=>{
try {
    console.log(message);
    callBack? callBack("Recivd your Message"):undefined
    
} catch (error) {
    socket.emit("costem_error",error)
}
}


}

export default new ChatService()