import type { Request, Response } from "express"
import { PostRepository } from "../../DB/repository/post.repository"
import { LikeActionEnum, postModel } from "../../DB/model/post.model"
import { UserRepository } from "../../DB/repository/user.repository"
import { UserModel } from "../../DB/model/User.models"
import { BadReqExpcation, NotFountExpcation } from "../../utils/respons/err.respons"
import { LikePostQurey } from "./post.Dto"
import { UpdateQuery } from "mongoose"
import { HPostDocument } from "../../DB/model/post.model"
// import { cloudMulterUpload } from "../../utils/multer/cloud.multer"
import { v4 as uuid } from "uuid"


class postservice {
        private userModel = new UserRepository(UserModel)
        private postModel = new PostRepository(postModel)


        constructor() { }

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

                console.log(attachements);
                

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

        // likePost =async(req:Request,res:Response):Promise<Response>=>{
        //   const {postId} =req.params as {postId:string}
        //   const {action}= req.query as LikePostQurey

        // let updateDate:UpdateQuery<HPostDocument>={
        //         $addToSet:{likes:req.user._id}     
        // }

        //   if(action===LikeActionEnum.unlike){
        //         updateDate={$pull:{likes:req.user?._id}}
        //   }

        //   const post= this.postModel.findOneAndUpdate({
        //         filter:{_id:postId},
        //            updateDate
        //   })

        //   if(!post){
        //         throw new NotFountExpcation("In_vaild post not Exist")
        //   }

        //         return res.status(201).json({message:"Done"})
        // }

        likePost = async (req: Request, res: Response): Promise<Response> => {
                const { postId } = req.params as { postId: string }
                const { action } = req.query as LikePostQurey
                let update: UpdateQuery<HPostDocument> = {
                        $addToSet: { likes: req.user?._id }
                }
                if (action === LikeActionEnum.unlike) {
                        update = { $pull: { likes: req.user?._id } }


                }

                const post = await this.postModel.findOneAndUpdate({
                        filter: { _id: postId },
                        update
                })

                if (!post) {
                        throw new NotFountExpcation("Invaild Post Not exists")
                }


                return res.status(200).json({ message: "Done" })



        }















}











export default new postservice()