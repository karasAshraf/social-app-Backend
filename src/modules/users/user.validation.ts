import {z} from "zod"
import { LogoutEnum } from "../../utils/secuirt/token.secuirt"
import { generalFieds } from "../../midleware/validation.midleware"
import { RoleEnum } from "../../DB/model/User.models"


export const logout={
body:z.strictObject({
    flag:z.enum(LogoutEnum).default(LogoutEnum.only)
})
}

export const sendFriendRequset={
    params:z.strictObject({
        userId:generalFieds.id
    })
}
export const acceptFriendRequest={
    params:z.strictObject({
        requestId:generalFieds.id
    })
}
export const chagneRole={
    params:z.strictObject({
        userId:generalFieds.id
    }),
    body:z.strictObject({
        role:z.enum(RoleEnum)

    })
}