
import  { Schema, Types ,model, models} from 'mongoose';
import { HydratedDocument } from 'mongoose';



export interface IComment{
    content?:string;
    attachements?:string[];



tags?:string[];

assetaFolderId?:string[];

createBy:Types.ObjectId;
commentId?:Types.ObjectId;
postId:Types.ObjectId;

likes?:Types.ObjectId[]

freezedAT?:Date
freeszeBy?:Types.ObjectId;


restorAt?:Date;
restoreBy?:Types.ObjectId;
 
createAt?:Date;
updatadAt?:Date;

}
const commentSchema =new Schema <IComment>({

content:{type:String, minlength:5,maxlength:500000,required:function(){
    return !this.attachements?.length
}},



tags:[{type:Schema.Types.ObjectId,ref:"User"}],

likes:[{type:Schema.Types.ObjectId,ref:"User"}],

createBy:{type:Schema.Types.ObjectId,ref:"User",required:true},

postId:{type:Schema.Types.ObjectId,ref:"User",required:true},
commentId:{type:Schema.Types.ObjectId,ref:"User",required:true},

restorAt:{type:Date},
restoreBy:{type:Schema.Types.ObjectId,ref:"User"},


},{timestamps:true,
    strictQuery:true
})

commentSchema.pre(["findOne","findOneAndUpdate"],function(next){
const query =this.getQuery()
if(query.paranoid===false){
this.setQuery({...query})
}else{
    this.setQuery({...query,freezeAT:{$exists:false}})
}
    next()
})

export const commentModel = models.comment || model<IComment>("comment",commentSchema)
export type HPostDocument = HydratedDocument<IComment>;

