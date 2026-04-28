import {  z} from "zod"
import { generalFieds } from "../../midleware/validation.midleware";

export const login ={
body:z.object({
email:generalFieds.email,
password:generalFieds.password,
// confirmPassword:generalFieds.confirmPassword

})

}


export const signup  ={
body:login.body.extend({
username:generalFieds.username,

// 
})
// .refine((data)=>{
// return data.confirmPassword===data.password
// },{
//     error:"password misMatch confirmPassword"
// })

//.superRefine((data,ctx)=>{
// console.log(data,ctx);
// if (data.password!==data.confirmPassword) {
//     ctx.addIssue({
//         code:"custom",
//         path:["confirmPasword"],
//         message:"password miss Mastch Confirm password"
//     })
// if (data.userName?.split(" ").length!=2) {
//     ctx.addIssue({
//         code:"custom",
//         path:["userName"],
//         message:"userName:lingen2 "
//     })
// }
// }
// })


//






}


export const confirmEmail  ={
body:z.strictObject({
email:generalFieds.email,
otp:generalFieds.otp

}) }

export const signupWithgmail  ={
body:z.strictObject({
idToken:z.string()
}) 
}

export const forgetPassword  ={
body:z.strictObject({
email:generalFieds.email
}) 
}
export const verfyforgotPassword  ={
body:forgetPassword.body.extend({
otp:generalFieds.otp
}) 
}
export const resetFrogotPassword={
body:verfyforgotPassword.body.extend({
password:generalFieds.password
}) 


}