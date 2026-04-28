
import { IAuthSocket } from "../../gatway/Dto.gatway";
import { ChatService } from "./chat.service";






export class ChatEvent{

private _chatService =new ChatService()
constructor(){}

sayHi=(socket:IAuthSocket)=>{
return socket.on("sayHi",(message,callBack)=>{
this._chatService.sayHi({message,socket,callBack})
})
}

}