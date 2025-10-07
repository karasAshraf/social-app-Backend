import {z} from "zod"
import { generalFieds } from "../../midleware/validation.midleware"
import { LikeActionEnum } from "../../DB/model/post.model"

export const likePost={
    params:z.strictObject({
postId:generalFieds.id
    }),
    query:z.strictObject({
        action:z.enum(LikeActionEnum).default(LikeActionEnum.like)
    })

}