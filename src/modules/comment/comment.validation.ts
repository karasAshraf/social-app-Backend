import {z} from "zod"
import { generalFieds } from "../../midleware/validation.midleware"

export const createComment={

    params:z.strictObject({postId:generalFieds.id}),
    body:z.strictObject({
tags: generalFieds.id.optional(),
  content: z.string().min(1),
    })
  
}





export const replyoncomment ={
params:createComment.params.extend({
    commentId:generalFieds.id
}),
body:createComment.body
}