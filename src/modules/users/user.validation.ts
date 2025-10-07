import {z} from "zod"
import { LogoutEnum } from "../../utils/secuirt/token.secuirt"


export const logout={
body:z.strictObject({
    flag:z.enum(LogoutEnum).default(LogoutEnum.only)
})



}