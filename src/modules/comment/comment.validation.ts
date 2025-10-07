import {z} from "zod"
import { generalFieds } from "../../midleware/validation.midleware"

export const createComment={

    params:z.strictObject({postId:generalFieds.id}),
    body:z.strictObject({
        tags:z.array(generalFieds.id).min(10).optional()
    })
  
}



export const replyoncomment ={
params:createComment.params.extend({
    commentId:generalFieds.id
}),
body:createComment.body
}