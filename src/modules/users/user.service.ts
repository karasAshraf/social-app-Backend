import { Response,Request } from "express";
import { createLoginCredentials, LogoutEnum,createRevokeToken } from "../../utils/secuirt/token.secuirt";
import{ILogoutReq} from "../users/user.Dto"
import { UpdateQuery } from "mongoose";
import { HUserDocumet, IUser, UserModel } from "../../DB/model/User.models";
import { UserRepository } from "../../DB/repository/user.repository";
import { TokenRepository } from "../../DB/repository/token.repository";
import { TokenModel } from "../../DB/model/token.Model";
import { JwtPayload } from "jsonwebtoken";


class UserService {
private tokenModel =new TokenRepository(TokenModel)
  private userModel=new UserRepository(UserModel)

  /**************** profile **************** */
  profile = async (req:Request, res: Response)=> {
    res.json({
      message: "Done",
      data: { user: req.user?._id , decoded: req.decoded?._iat }
    });
  };
  /**************** profileImage **************** */
profileImage= async(req:Request,res:Response)=>{

  
  res.status(201).json({
    message: "Done",
    data: { file: req.file }
  });
};

  /*********************logout******************************************** */

logout= async (req:Request, res: Response)=> {
 const {flag}:ILogoutReq=req.body
 let statusCode:number=200
const update:UpdateQuery<IUser>={}
switch (flag) {
  case LogoutEnum.all :
 update.chengeCredentialTime= new Date()
    break;

  default:
await createRevokeToken(req.decoded as JwtPayload)
statusCode=201
    break;
}
await this.userModel.updataOne({
  filter:{_id:req.decoded?._id},
  update
})

    res.status(statusCode).json({
      message: "Done",
    });
  };
/*********************refreshTokenPoint******************************************** */
refreshTokenPoint=async(req:Request,res:Response)=>{

const credetails =await createLoginCredentials(req.user as HUserDocumet)
await createRevokeToken(req.decoded as JwtPayload)

return res.status(201).json({message:"Done",data:{credetails}})
}








}

export default new UserService();
