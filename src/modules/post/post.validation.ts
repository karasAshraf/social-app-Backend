import { string, z} from "zod"
import { generalFieds } from "../../midleware/validation.midleware"
import { Allowcomments, AvailablitityEnum, LikeActionEnum } from "../../DB/model/post.model"


export const likePost={
    params:z.strictObject({
postId:generalFieds.id
    }),
    query:z.strictObject({
        action:z.enum(LikeActionEnum).default(LikeActionEnum.like)
    })

}

export const updatePost={
    params:z.strictObject({
postId:generalFieds.id
    }),
   body:z.object({
    content:string().min(2).max(5000000).optional(),
    attachments:z.array(string()).max(2).optional(),
    removeAttachaments:z.array(string()).max(2).optional(),
    allowcomments:z.enum(Allowcomments).optional(),
    availablty:z.enum(AvailablitityEnum).optional(),
    tags:z.array(generalFieds.id).max(10).optional(),
    removeTags:z.array(generalFieds.id).max(10).optional(),

   }).superRefine((data,ctx)=>{
if(!Object.values(data).length){
    ctx.addIssue({
        code:"custom",
        message:"At least one field is required"
    })}

    if (data.tags?.length && data.tags?.length!== [...new Set(data.tags)].length) {
ctx.addIssue({
    code:"custom",
    path:["tags"],
    message:"tags must be unique"
})
    }})

//        if (data.removeTags?.length && data.removeTags?.length!== [...new Set(data.removeTags)].length) {
// ctx.addIssue({
//     code:"custom",
//     path:["removeTags"],
//     message:"tags must be unique"
// })
//     }})




}