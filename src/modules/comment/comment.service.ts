import { Request,Response } from "express"
import { PostRepository } from "../../DB/repository/post.repository"
import { Allowcomments, postModel } from "../../DB/model/post.model"
import { UserRepository } from "../../DB/repository/user.repository"
import { UserModel } from "../../DB/model/User.models"
import { CommentRepository } from "../../DB/repository/comment.repository"
import { commentModel } from "../../DB/model/comment"
import { Types } from "mongoose"
import { NotFountExpcation,BadReqExpcation} from "../../utils/respons/err.respons"

class CommentService {
constructor(){}
private postModel= new PostRepository(postModel) 
private userModel =new UserRepository(UserModel)
private commentModel =new CommentRepository(commentModel)

// الوظيفة postAvailability(req) الهدف منها تحديد هل المستخدم الحالي مسموح له يشوف البوست أو لا.
private postAvailability(req: Request) {
  const userId = req.user?._id;

  return [
    { availability: 'public' },
    { availability: 'private', createdBy: userId },
  ];
}

createComment =async(req:Request,res:Response):Promise<Response>=>{
const {postId} =req.params as unknown as {postId:Types.ObjectId}
const post =await this.postModel.findOne({
filter:{
    _id:postId,
    allowcomments:Allowcomments.allow,
    $or: this.postAvailability(req)
}
})
if(!post){
throw new NotFountExpcation("file to find matching result")
}
  if (req.body.tags?.length &&
                        ((await this.userModel.find({ filter: { _id: { $in: req.body.tags } } }))//DB
                                .length === req.body.tags.length)) {
                        throw new BadReqExpcation("some methion user are Not Exist")
                }

                let attachements: string[]=[]

                if (req.files?.length) {
                        attachements = (req.files as Express.Multer.File[])
                                .map(file => `/uploads/${file.filename}`);
                }

                console.log(attachements);
                

                const [comment] = (await this.postModel.create({
                        data: [
                                {
                                        ...req.body,
                                        attachements,
                                        postId,
                                        createBy: req.user._id
                                }
                        ]
                })) || []



                if (!comment) {
                        // if (attachements.length) {
                        //         await deleteFile({ url: attachements })
                        // }

                        throw new BadReqExpcation("fail to create this commet")
                }



    
 return res.status(201).json({message:"Done"})
}



replyonComment =async(req:Request,res:Response):Promise<Response>=>{
const {postId,commentId}=req.params as unknown as {postId:Types.ObjectId;
        commentId:Types.ObjectId
}

const comment =await this.commentModel.findOne({
filter:{
    _id:commentId,
    postId,
},
options:{
        populate:[{
                path:"postId",
                match:{
                        allawComments:Allowcomments.allow,
                        $or:this.postAvailability(req)
                        
                }
        }]
}
})
if(!comment?.postId){
throw new NotFountExpcation("file to find matching result")
}
  if (req.body.tags?.length &&
                        ((await this.userModel.find({ filter: { _id: { $in: req.body.tags } } }))//DB
                                .length === req.body.tags.length)) {
                        throw new BadReqExpcation("some methion user are Not Exist")
                }

                let attachements: string[]=[]

                if (req.files?.length) {
                        attachements = (req.files as Express.Multer.File[])
                                .map(file => `/uploads/${file.filename}`);
                }

                console.log(attachements);
                

                const [reply] = (await this.postModel.create({
                        data: [
                                {
                                        ...req.body,
                                        attachements,
                                        postId,
                                        commentId,
                                        createBy: req.user._id
                                }
                        ]
                })) || []



                if (!reply) {
                        // if (attachements.length) {
                        //         await deleteFile({ url: attachements })
                        // }

                        throw new BadReqExpcation("fail to create this commet")
                }



    
 return res.status(201).json({message:"Done"})
}



}

export default new CommentService()