import type { NextFunction,Response,Request} from "express"
import {decodedToken,TokenEnum} from "../utils/secuirt/token.secuirt"
import{BadReqExpcation, ExpcationError} from "../utils/respons/err.respons"
import { RoleEnum } from "../DB/model/User.models"
                                                                                                                                          
export const authentcation =(tokenType:TokenEnum=TokenEnum.access)=>{
  return async (req:Request,res:Response,next:NextFunction)=>{

if (!req.headers.authorization) {
    throw new BadReqExpcation("vaildition error",{
        key:"headers",
        issues:[{path:"authorization",meesage:"missing authorization"}]
    })
}
const {user,decoded}=await decodedToken({
    authorization:req.headers.authorization,
    tokenType
})
req.user=user,
req.decoded=decoded
next()

  }  
}






export const authorization =(accassRoles:RoleEnum[]=[],tokenType:TokenEnum=TokenEnum.access)=>{
  return async (req:Request,res:Response,next:NextFunction)=>{

if (!req.headers.authorization) {
    throw new BadReqExpcation("vaildition error",{
        key:"headers",
        issues:[{path:"authorization",meesage:"missing authorization"}]
    })
}
const {user,decoded}=await decodedToken({
    authorization:req.headers.authorization,
    tokenType
})
if ((!accassRoles.includes(user.role))) {
  throw new ExpcationError("Not Authorizid Account",403)
  
}
req.user=user,
req.decoded=decoded
next()

  }  
}