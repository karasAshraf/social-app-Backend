import { Response,Request } from "express";
import { createLoginCredentials, LogoutEnum,createRevokeToken } from "../../utils/secuirt/token.secuirt";
import{ILogoutReq} from "../users/user.Dto"
import { Types, UpdateQuery } from "mongoose";
import { HUserDocumet, IUser, RoleEnum, UserModel } from "../../DB/model/User.models";
import { UserRepository } from "../../DB/repository/user.repository";
import { TokenRepository } from "../../DB/repository/token.repository";
import { TokenModel } from "../../DB/model/token.Model";
import { JwtPayload } from "jsonwebtoken";
import { PostRepository } from "../../DB/repository/post.repository";
import { postModel } from "../../DB/model/post.model";
import { NotFountExpcation,confictExpcaption,BadReqExpcation } from "../../utils/respons/err.respons";
import { friendRequestRepository } from "../../DB/repository/friendRequset.reqpository";
import { friendsRequestModel } from "../../DB/model/friendRequset";
class UserService {
private tokenModel =new TokenRepository(TokenModel)
  private userModel=new UserRepository(UserModel)
  private postModel =new PostRepository(postModel)
private friendRequestModel =new friendRequestRepository(friendsRequestModel)
  /**************** profile **************** */
  profile = async (req:Request, res: Response)=> {
    return res.json({
      message: "Done",
      data: { user: req.user?._id , decoded: req.decoded?._iat }
    });
  };
  


  /**************** profileImage **************** */
profileImage= async(req:Request,res:Response)=>{

  await req.user?.populate("friends") 
  res.status(201).json({
    message: "Done", 
    data: { file: req.file }
  });
};
/************************dashhbord***************************** */
// dashhbord= async(req:Request,res:Response)=>{

// const results=await Promise.allSettled({
// this.userModel.find({filter:{}}),
// this.postModel.find({filter:{}})
// }) 
//هنا في سنتكاتكس ارور هدف الكود اني اجيب اليوزر والادمين 

//   res.status(201).json({
//     message: "Done",
//     data: { results}
//   });
// };
/**************************changeRole*************************************** */
changeRole= async(req:Request,res:Response)=>{
const {userId}=req.params as unknown as {userId:Types.ObjectId}
const {role}:{role:RoleEnum}=req.body
if (req.user?._id.toString() === userId.toString()) {
    // استخدم استثناء يوضح أن العملية محظورة
    throw new  NotFountExpcation("Access Denied: You cannot modify your own role."); 
}
const denyRoles:RoleEnum[]=[role,RoleEnum.superAdmin]
if (req.user?.role===RoleEnum.admin) {
  denyRoles.push(RoleEnum.admin)
} 

const user =await this.userModel.findOneAndUpdate({
  filter:{
    _id:userId as Types.ObjectId,
    denyRoles:{$nin:denyRoles}

  },update:{
    role
  }
})
if (!user) {
  throw new NotFountExpcation("fail to find matching result")
}
  res.status(201).json({
    message: "Done",
    data: { user}
  });
};
// الكود ده في مشكلة معينغش اديمن يعدل ادمين تانس ومش شغال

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
/******************sendFriendRequset********************************************** */

sendFriendRequset=async(req:Request,res:Response)=>{
const {userId}=req.params as unknown as {userId:Types.ObjectId} 
const checkFriendsRequsetExist= await this.friendRequestModel.findOne({
  filter:{
    createBy:{$in:[req.user?._id,userId]},
    sendTo:{$in:[req.user?._id,userId]}
  }
})
if(checkFriendsRequsetExist){
 throw new confictExpcaption("friend requset already exist")
}
const user =await this.userModel.findOne({filter:{_id:userId}})
if (!user) {
  throw new NotFountExpcation("Not Exist user")
}
const [friendRequset]= await this.friendRequestModel.create({
  data:[{
    createBy:req.user?._id as Types.ObjectId,
    sendTo:userId
  }]
})||[];
if (!friendRequset) {
  throw new BadReqExpcation("fail sommthing want wrong !!!")
}

return res.status(201).json({message:"Done"})
}
/*****************acceptRequset*************************************** */
acceptRequest=async(req:Request,res:Response)=>{

const {requsetId}=req.params as unknown as {requsetId:Types.ObjectId} 

const friendRequset= await this.friendRequestModel.findOneAndUpdate({
  filter:{
   _id:requsetId,
   sendTo:req.user?._id,
   acceptedAT:{$exists:false}   
  },
  update:{
    accepteAT:new Date()
  }
})


if (!friendRequset) {
  throw new BadReqExpcation("fail sommthing want wrong !!!")
}
await Promise.all([
  await this.userModel.updataOne({
    filter:{_id:friendRequset.createBy},
    update:{
      $addToSet:{friends:friendRequset.sendTo}
    }
  }),

  await this.userModel.updataOne({
    filter:{_id:friendRequset.sendTo},
    update:{
      $addToSet:{friends:friendRequset.createBy}
    }
  }),
])

return res.status(201).json({message:"Done"})
}

}


export default new UserService();
