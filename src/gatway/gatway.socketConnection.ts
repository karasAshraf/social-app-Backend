import { Server as httpServer } from "node:http"
import { Server, Socket } from "socket.io";
import {  decodedToken, TokenEnum } from "../utils/secuirt/token.secuirt"
import {BadReqExpcation} from "../utils/respons/err.respons"
import {IAuthSocket} from "../gatway/Dto.gatway" 
import { ChatGatWay } from "../modules/chat/chat.gatway";
export const intialiaze =(httpServer:httpServer)=>{
const io = new Server(httpServer, {
  cors: {
    origin: "*"
  }
});



const connectionSocket =new Map<string,string[]>() //{key:value}
//maiddleware
io.use(async (socket:IAuthSocket,next)=>{
  try {
    // const {user,decoded}= 
    const {user,decoded}= await decodedToken({
      authorization:socket.handshake.auth.authorization||"",
      tokenType:TokenEnum.access
    }) 
const userTabs=connectionSocket.get(user._id.toString())||[]
userTabs.push(socket.id)

connectionSocket.set(user._id.toString(),userTabs)
socket.credentialsToken={user,decoded}

    new BadReqExpcation("Fail Authentication Middliware")
    next()
  } catch (error:any) {
    next(error)
  }


})



const chatGatWay =new ChatGatWay()
io.on("connection", (socket:IAuthSocket) => {
console.log(socket.credentialsToken?.user._id?.toString() as string);

chatGatWay.register(socket)
  socket.on("Holle",(data,callBack)=>{
    console.log({data});
    callBack("Done stlamet Data to Beck end انا ستلمت الداتا")
  })

//  io.emit("karas",{name:"karas",age:525},(res:Response)=>{
// console.log({res});
//   })



//disconnect
socket.on("diconnect",()=>{
const userId=socket.credentialsToken?.user.id.tostring()as string
let remainingTabs=
connectionSocket.get(userId)?.filter((Tab)=>{
return Tab !== socket.id
})
if (remainingTabs?.length) {
  connectionSocket.set(userId,remainingTabs)
}
else{
  connectionSocket.delete(userId)
}


console.log(`after Delete ${connectionSocket}`);
  
})

});

io.of("/admin").on("connection",(socket:Socket)=>{
  console.log("Admin Channal::",socket.id);
socket.on("disconnect",()=>{
console.log(`logout From::${socket.id}`);

})

})
///kada open connection the BE



}