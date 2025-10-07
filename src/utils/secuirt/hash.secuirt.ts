import {compare, hash } from "bcrypt"

export const generateHash =async (plainTaxt:string,salt:number=Number(process.env.SALT)):Promise<string>=>{

    return await  hash(plainTaxt,salt)
}

export const comparHash =async(plainTaxt:string,hash:string):Promise<boolean>=>{
return await compare(plainTaxt,hash)
}