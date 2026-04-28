import type { Request,Response,NextFunction } from "express"

export interface IError extends Error{
    statusCode:number
}

export class ExpcationError extends Error{
constructor(
public override  message:string, 

    public statusCode:number 
    ,public override cause?:unknown){
    super()
    this.name=this.constructor.name
}
}

export class BadReqExpcation extends ExpcationError{
    constructor(message:string,cause?:unknown){
        super(message,400,cause)
    }
}

export class NotFountExpcation extends ExpcationError{
    constructor(message:string,cause?:unknown)
{super(message,404,cause)}
}

export class confictExpcaption extends ExpcationError{
    constructor(message:string,cause?:unknown)
{super(message,409,cause)}
}
export const globalErrorHandaling=(error:IError,req:Request,res:Response,next:NextFunction)=>{
return res.status(error.statusCode||500).json({
  err_message:error.message||"server Error",
  stack:process.env.MOOD==="development"?error.stack:undefined,
  error,

})
}