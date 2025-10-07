import { EventEmitter } from "node:events";
import Mail from "nodemailer/lib/mailer";
import { verifyEmail } from "../email/verfy.templete";
import { sendEmail } from "../email/send.Email";

export const emailEvent= new EventEmitter()

interface IEmail extends Mail.Options{
    otp:number
}

emailEvent.on("Confirm Email",async(data:IEmail)=>{

    try {
        data.subject="Confirm Email",
        data.html=verifyEmail({
            otp:data.otp,
            title:"confirm Email"
        })
        await sendEmail(data)
    } catch (error) {
        console.log("Fail confirm Send Email",error);
        
    }

})


emailEvent.on("ResetPassword",async(data:IEmail)=>{

    try {
        data.subject="ResetPassword",
        data.html=verifyEmail({
            otp:data.otp,
            title:"Send Code"
        })
        await sendEmail(data)
    } catch (error) {
        console.log("Fail confirm Send Email",error);
        
    }


})