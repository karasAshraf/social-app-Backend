import type { Request, Response } from "express"
import { PostRepository } from "../../DB/repository/post.repository"
import { Allowcomments, AvailablitityEnum, LikeActionEnum, postModel } from "../../DB/model/post.model"
import { UserRepository } from "../../DB/repository/user.repository"
import { UserModel } from "../../DB/model/User.models"
import { BadReqExpcation, NotFountExpcation } from "../../utils/respons/err.respons"
import { LikePostQurey } from "./post.Dto"
import { UpdateQuery } from "mongoose"
import { HPostDocument } from "../../DB/model/post.model"
//  import { cloudMulterUpload } from "../../utils/multer/cloud.multer"
import { v4 as uuid } from "uuid"
import {Types} from "mongoose"
// import { storageEnum } from "../../utils/multer/cloud.multer"
// import { uploadFiles } from "../../utils/multer/uploadFile"
export const Availablitity=(req:Request)=>{
return [
{availablitity:AvailablitityEnum.public},
{availablitity:AvailablitityEnum.onlyme,createBy:req.user._id},
{availablitity:AvailablitityEnum.friends,
       createBy:{$in:[...(req.user?.friends||[]),req.user?._id]}
},{
availablitity:{$ne:AvailablitityEnum.onlyme},
tags:{$in:req.user?._id}
}
   ]

}

class postservice {
        private userModel = new UserRepository(UserModel)
        private postModel = new PostRepository(postModel)


        constructor() { }
///***********************creatPost********************************** */
        createPost = async (req: Request, res: Response): Promise<Response> => {
                
                if (req.body.tags?.length &&
                        ((await this.userModel.find({ filter: { _id: { $in: req.body.tags } } }))//DB
                                .length === req.body.tags.length)) {
                        throw new BadReqExpcation("some methion user are Not Exist")
                }

                let assetaFolderId: string = uuid()
                let attachements: string[]=[]

     

                if (req.files?.length) {
                        attachements = (req.files as Express.Multer.File[])
                                .map(file => `/uploads/${file.filename}`);
                }

                
                

                const [post] = (await this.postModel.create({
                        data: [
                                {
                                        ...req.body,
                                        attachements,
                                        assetaFolderId,
                                        createBy: req.user._id
                                }
                        ]
                })) || []



                if (!post) {
                        // if (attachements.length) {
                        //         await deleteFile({ url: attachements })
                        // }

                        throw new BadReqExpcation("fail to create this post")
                }



                return res.status(201).json({ message: "created post successfully" })

        }
/***********************updatePost********************************** */
       updatePost = async (req: Request, res: Response): Promise<Response> => {

        const {postId} =req.params as unknown as {postId:Types.ObjectId};
        const post =await this.postModel.findOne({
                filter:{
                        _id:postId,
                        createBy:req.user?._id

                }
        })
        if (!post) {
                throw new NotFountExpcation("fail to find matching result")
        }

                
         if (req.body.tags?.length &&
                        ((await this.userModel.find({ filter: { _id: { $in: req.body.tags } } }))//DB
                                .length === req.body.tags.length)) {
                        throw new BadReqExpcation("some methion user are Not Exist")
                }

                let assetaFolderId: string = uuid()
                let attachements: string[]=[]
// if(req.files?.length){
//         attachements= await  cloudMulterUpload({
//                 storageEnum:storageEnum.memory,
//                 path:`user/${post.createBy}/post/${post.assetaFolderId}`, 
//                 files:req.files as Express.Multer.File[] 

//         })
//}

                if (req.files?.length) {
                        attachements = (req.files as Express.Multer.File[])
                                .map(file => `/uploads/${file.filename}`);
                }

                 const updatePost =await  this.postModel.updataOne({
                        filter:{_id:postId},
                      update:{
                        content:req.body.content,
                
                        allowcomments:req.body.Allowcomments||post.allowcomments,
                        availablitity:req.body.AvailablitityEnum||post.availablitity,
                                $addToSet:{
                                        attachaments:{$each:attachements||[]},
                                        tags:{$each:req.body.tags||[]}
                                },
                                $pull:{
                                        attachements:{$in:req.body.removeAttachents||[]},
                                        tags:{$in:req.body.removedTags|| []}
                                }
                      
                }
       })

               




                if (!post) {
                        // if (attachements.length) {
                        //         await deleteFile({ url: attachements })
                        // }

                        throw new BadReqExpcation("fail to create this post")
                }



                return res.status(201).json({ message: "created post successfully" })

        }


        
        /*****مشكلة في like */

        likePost = async (req: Request, res: Response): Promise<Response> => {
    const { postId } = req.params as { postId: string };
    const { action } = req.query as LikePostQurey;

    let update: UpdateQuery<HPostDocument> = {
        $addToSet: { likes: req.user?._id }
    };

    if (action === LikeActionEnum.unlike) {
        update = { $pull: { likes: req.user?._id } };
    }

    // ✅ هنا التعديل
const post = await this.postModel.findOneAndUpdate(
  {
    _id: postId,
    $or: Availablitity(req) 
  },
  update,
  { new: true }
)



    if (!post) {
        throw new NotFountExpcation("Invalid Post Not exists");
    }

    return res.status(200).json({ message: "Done" });
};
/************************************************** */


















}











export default new postservice()