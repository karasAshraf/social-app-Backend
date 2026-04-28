
import { IAuthSocket } from "../../gatway/Dto.gatway";
import { ChatEvent } from "./chat.event";


export class ChatGatWay{
    private _chatEvent = new ChatEvent()
constructor(){}

register=(Socket:IAuthSocket)=>{
this._chatEvent.sayHi(Socket)
}



}