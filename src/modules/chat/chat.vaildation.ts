

import z from "zod"

import { generalFieds } from "../../midleware/validation.midleware"

export const getChatSchema ={
params:z.strictObject({
    userId:generalFieds.id
})


}