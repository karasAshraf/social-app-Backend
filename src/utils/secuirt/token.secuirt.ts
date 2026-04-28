import {v4 as uuid} from "uuid"
import { sign,verify } from "jsonwebtoken"
import type { JwtPayload, Secret,SignOptions } from "jsonwebtoken"
import {HUserDocumet, RoleEnum,UserModel} from "../../DB/model/User.models"
import { BadReqExpcation, ExpcationError, NotFountExpcation } from "../respons/err.respons"
import { UserRepository } from "../../DB/repository/user.repository"
import { TokenRepository } from "../../DB/repository/token.repository"
import { TokenModel } from "../../DB/model/token.Model"


export enum signatureLevelEnum{
    Bearer="Bearer",
    admin="admin"
}

export enum TokenEnum{
    access="access",
    Refresh="Refresh"
}

export enum LogoutEnum{
    only="only",
    all="all"
}

export const generateToken=({
    payload,
    secret=process.env.ACCESS_USER_TOKEN_SIGNTURE as string
    ,options={expiresIn:Number(process.env.ACCESS_TOKEN_EXPIRES_IN)}
}:{
    payload:  object,
     secret?: Secret,
       options?: SignOptions 
}):string=>{
    return sign(payload,secret,options)
}


//Paylod _id iatعبارة عن تاكيد من التكوين بريجع ملومات 

export const verfiyToken=async({token,secret=process.env.ACCESS_USER_TOKEN_SIGNTURE as string}:
    { token: string,
    secret?: Secret }):Promise<JwtPayload>=>{
return verify(token,secret) as JwtPayload

}




//prifix علامة يتاعت كل signature
export const  detectsignatureLevel=async(role:RoleEnum=RoleEnum.user):Promise<signatureLevelEnum>=>{
let signatures:signatureLevelEnum =signatureLevelEnum.Bearer
switch (role) {
    case RoleEnum.admin:
        case RoleEnum.superAdmin:
        signatures=signatureLevelEnum.admin
        break;
    default:
        signatures=signatureLevelEnum.Bearer
        break;
}
return signatures
}

export const getSingature=async(signatureLevel=signatureLevelEnum.Bearer)
:Promise<{ access_signature: string, refresh_signature: string }>=>{

let signatures: { access_signature: string, refresh_signature: string } = {
    access_signature: "",
    refresh_signature: ""
}
switch (signatureLevel) {
    case signatureLevelEnum.admin:
        signatures.access_signature=process.env.ACCESS_ADMIN_TOKEN_SIGNTURE as string
        signatures.refresh_signature=process.env.REFRESH_ADMIN_TOKEN_SIGNTURE as string
        break;
        //  signatures.access_signature = process.env.ACCESS_ADMIN_TOKEN_SIGNTURE as string
        //     signatures.refresh_signature = process.env.REFRESH_ADMIN_TOKEN_SIGNTURE as string
        //     break;
    default:
        signatures.access_signature=process.env.ACCESS_USER_TOKEN_SIGNTURE as string,
        signatures.refresh_signature=process.env.REFRESH_USER_TOKEN_SIGNTURE as string
        break;
}
return signatures

}


export const createLoginCredentials =async (user:HUserDocumet )=>{
    const signatureLevel=await detectsignatureLevel(user.role)
    const signatures =await getSingature(signatureLevel)
   const jwtid=uuid()
    
const access_token = generateToken({
  payload: { _id: user._id },
  secret:signatures.access_signature,
   options:{expiresIn:Number(process.env.ACCESS_TOKEN_EXPIRES_IN),jwtid}
});

const refresh_token=generateToken({
    payload:{_id:user._id},
    secret:signatures.refresh_signature,
    options:{expiresIn:Number(process.env.REFRESH_TOKEN_EXPIRES_IN),jwtid}
})

return {access_token,refresh_token}

}



export const decodedToken=async({authorization,tokenType=TokenEnum.access}:{authorization:string,tokenType?:TokenEnum})=>{
const userModel = new UserRepository(UserModel);
const tokenModel = new TokenRepository(TokenModel)
    const [prefix,token]= authorization.split(" ")
    if (!prefix||!token) {
        throw new ExpcationError("not matching Prefix",403)
    }
   const signature =await getSingature(prefix as signatureLevelEnum)

 const decoded = await verfiyToken({
    token,
    secret:tokenType===TokenEnum.Refresh?signature.refresh_signature:signature.access_signature
 })
 if (!decoded?._id||!decoded?.iat) {
    throw new BadReqExpcation("invaild Payload Token")
 }
 if (await tokenModel.findOne({filter:{jti:decoded.jti}})) {
    throw new ExpcationError("Invaild or old Login Credartial",403)
 }

 const user =await userModel.findOne({
filter: {_id:decoded } })


if (!user) {
    throw new NotFountExpcation("User Not Fount")
}
 if ((user.chengeCredentialTime?.getTime()||0)>decoded.iat*1000) {
    throw new ExpcationError("Invaild or old Login Credartial",403)
 }

return {user,decoded}



}


export const createRevokeToken=async(decoded:JwtPayload)=>{
    const tokenModel = new TokenRepository(TokenModel)
    const [result]=
    await tokenModel.create({
data:[{
jti:decoded?.jti as string,
expirenIn:decoded?.iat as number
 + Number(process.env.REFRESH_TOKEN_EXPIRES_IN),
userId:decoded?._id
}],
})||[];
if (!result) {
    throw new BadReqExpcation("fail to revoke this token")
}
}
