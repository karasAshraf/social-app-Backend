
import {  Socket } from "socket.io";
import { HUserDocumet } from "../DB/model/User.models"
import { JwtPayload } from "jsonwebtoken"

export interface IAuthSocket extends Socket{
credentialsToken?:{
user:Partial<HUserDocumet>
decoded:JwtPayload
}

}
