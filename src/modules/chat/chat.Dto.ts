import { IAuthSocket } from "../../gatway/Dto.gatway"

export interface ISayHiDto{
message:string,
socket:IAuthSocket,
callBack:any

}