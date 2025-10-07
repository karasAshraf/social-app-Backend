
import type { Request, Response } from "express"
import { IsigunupReq, IconfimEmailReq, ILoginReq,IGmail,IForgotCode,IverfyForgotpassword } from "./auth.Dto";
import { comparHash, generateHash } from "../../utils/secuirt/hash.secuirt"
import { providerEnum, UserModel } from "../../DB/model/User.models";
import { UserRepository } from "../../DB/repository/user.repository";
import { BadReqExpcation, confictExpcaption, NotFountExpcation,ExpcationError } from "../../utils/respons/err.respons";
import { generatOTPeNumber } from "../../utils/otp"
import { emailEvent } from "../../utils/event/Email.event";
import { createLoginCredentials } from "../../utils/secuirt/token.secuirt";
import {OAuth2Client, type TokenPayload} from 'google-auth-library' ;




class authentcation {

    private userModel = new UserRepository(UserModel)  
    constructor() { }
  
private async verfyGmailAccont(idToken: string):Promise<TokenPayload> {
  const client = new OAuth2Client(process.env.WEB_CLIENT_ID);

  const ticket = await client.verifyIdToken({
    idToken,
    audience: process.env.WEB_CLIENT_ID?.split(",")||[], // ممكن تبقى string أو array
  });
  const payload = ticket.getPayload();
  if (!payload?.email_verified) {
    throw new BadReqExpcation("Fial to verify this google account")
  }
return payload
}


    


signupWithgmail=async(req:Request,res:Response):Promise<Response>=>{
const {idToken}:IGmail=req.body
const {email,family_name,given_name,picture}=await this.verfyGmailAccont(idToken)
const user =await this.userModel.findOne({
    filter:{email}
})
if (user) {
    if (user.provider===providerEnum.google) {
        return await this.logWithGmail(req,res)
    }
    throw new confictExpcaption("Email Exist With Provider")
}
const [newUser]= await this.userModel.create({
    data:[{firstName:given_name as string
        ,lastName:family_name as string
        , porfileImage:picture as string,
        confirmedAt:true 
    }]
})||[]
if(!newUser){
throw new ExpcationError("fail to signup with gmail try agiane",404)
}

const credentails=await createLoginCredentials(newUser)
    
return res.status(201).json({message:"Done",date:{credentails}})
}
/********************************************************************** */


logWithGmail=async(req:Request,res:Response):Promise<Response>=>{
const {idToken}:IGmail=req.body
const {email}=await this.verfyGmailAccont(idToken)
const user =await this.userModel.findOne({
    filter:{email,
        provider:providerEnum.google
    }
})
if (!user) {
    throw new confictExpcaption("Email Not Exist ")
}
const credentails=await createLoginCredentials(user)
    
return res.json({message:"Done",date:{credentails}})
}

/*******************************signupWithgmail*************************************************************************** */

    signup = async (req: Request, res: Response): Promise<Response> => {
        let { username,email, password }: IsigunupReq = req.body


        const checkUserExist = await this.userModel.findOne({
            filter: { email },
            select: "email",
            options: {
                lean: true
            }
        })

        if (checkUserExist?._id) {
            throw new confictExpcaption("User Exist")
        }
    
        const otp = generatOTPeNumber()

        const user = await this.userModel.createUser({
            data: [{
            username
                , email,
                password,
                confirmEmailOtp:`${otp}`,

            }]
        })
        emailEvent.emit("Confirm Email", {
            to: email,
            otp
        })
        return res.status(201).json({ message: "Done", data: { user } })
    }


    //*************************ConfirEmail********************************************************************* */
confirmEmail = async (req: Request, res: Response) => {
  const { email, otp }: IconfimEmailReq = req.body;

  // 1) دور على الـ user
 const user = await this.userModel.findOne({
  filter: {
    email,
    confirmEmailOtp: { $exists: true, $ne: null },
    confirmedAt: true
  }
});

console.log(user);
  if (!user) {
    throw new BadReqExpcation("User not exist");
  }

  // 2) تحقق من الـ otp
  if (!(await comparHash(otp, user.confirmEmailOtp as string))) {
    throw new BadReqExpcation("OTP not matching to confirmation");
  }

  // 3) حدث البيانات
  await this.userModel.findOne({
  filter: {
    email,
    confirmEmailOtp: { $exists: true, $ne: null },
    confirmedAt: { $exists: false }
  }
});

  return res.status(200).json({ message: "Done confirmation Email" });
};

    /****************************login************************************************* */
    login = async (req: Request, res: Response): Promise<Response> => {

        const { email, password }: ILoginReq = req.body

        const user = await this.userModel.findOne({
            filter: { email }
        })
        if (!user) {
            throw new NotFountExpcation("In_vaild login data")
        }
        if (!user.confirmedAt) {
            throw new BadReqExpcation("verfiy your account first")
        }
        if (!(await comparHash(password, user.password))) {
            throw new NotFountExpcation("password Not matching")
        }


        const credentialsToken = await createLoginCredentials(user)

        return res.status(200).json({ message: "Done", data: { credentialsToken } })
    }
    /****************************forgetPassword************************************************* */
sendForgotCode = async (req: Request, res: Response): Promise<Response> => {

        const { email}:IForgotCode= req.body

        const user = await this.userModel.findOne({
            filter: { email,provider:providerEnum.system,
                confirmedAt:{$exists:true}
             }
        })
        if (!user) {
            throw new NotFountExpcation("In_vaild Account  ")
        }
   const otp = generatOTPeNumber();

  const Result = await this.userModel.updataOne({
    filter: { email },
    update: {
      resertPasswordOtp: await generateHash(String(otp))  // ✅ اسم الحقل مظبوط
    }
  });

  console.log("Update Result:", Result);


        if(!Result){
            throw new BadReqExpcation("fail to send Code please try again")
        }
        emailEvent.emit("ResetPassword",{to:email,otp})

        return res.status(200).json({ message: "Done" })
    }
// ///////////////////////////****************//////////////******************************************** */
verifyforgotPassword= async (req: Request, res: Response): Promise<Response> => {

        const {email,otp}:IverfyForgotpassword= req.body

        const user = await this.userModel.findOne({
            filter: { email
                ,provider:providerEnum.system,
                resertPasswordOtp:{$exists:true}
             }
        })
       

        if (!user) {
            throw new NotFountExpcation("In_vaild Account  ")
        }
        if(!(await comparHash(otp,user.resertPasswordOtp as string))){
            throw new BadReqExpcation("Invald Otp",404)

        }

       
        return res.status(200).json({ message: "Done" })
    }
/********************************************************************************************** */
resetFrogotPassword= async (req: Request, res: Response): Promise<Response> => {

        const {email,otp,password}= req.body
const user = await this.userModel.findOne({
  filter: {
    email,
    provider: providerEnum.system,
     resertPasswordOtp: { $exists: true }
 
  }
});
;


if(!user){
throw new BadReqExpcation("user Not Exist")
}

     // اعمل المقارنة كـ string
  const isValid = await comparHash(String(otp), user.resertPasswordOtp as string);

  if (!isValid) {
    throw new BadReqExpcation("Invalid Otp", 404);
  }
        const result=await this.userModel.updataOne({
            filter:{email},
            update:{
               password:await generateHash(password),
               chengeCredentialTime:new Date(),
               $unset:{resertPasswordOtp:1}

            }
        })
        console.log(result,"result");
        
   if (result.matchedCount === 0) {
  throw new NotFountExpcation("In_vaild Account");
}
     
       
        return res.status(200).json({ message: "Done" })
    }
/**************************************************************************************** */



















}
export default new authentcation()