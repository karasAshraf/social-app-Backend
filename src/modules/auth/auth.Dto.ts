
// export interface IsigunupReq{userName:string,email:string,password:string}

import *as validtors from "./auth.validation"
import {z} from "zod"

export type IsigunupReq =z.infer<typeof validtors.signup.body>
export type IconfimEmailReq=z.infer<typeof validtors.confirmEmail.body >
export type ILoginReq=z.infer<typeof validtors.login.body>
export type IForgotCode=z.infer<typeof validtors.forgetPassword.body>
export type IverfyForgotpassword=z.infer<typeof validtors.verfyforgotPassword.body>
export type IresetFrogotPassword=z.infer<typeof validtors.resetFrogotPassword.body>
export type IGmail=z.infer<typeof validtors.signupWithgmail.body>