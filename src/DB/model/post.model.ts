
import  { Schema, Types ,model, models} from 'mongoose';
import { HydratedDocument } from 'mongoose';

export enum  Allowcomments{
    allow="allow",
    dany="deny"
}

export enum AvailablitityEnum{
    public="public",
    friends="friends",
    onlyme="onlyme"
}

export enum LikeActionEnum{
like="like",
unlike="unlike"
}
export interface IPost{
    content?:string;

    attachements?:string[];

allowcomments?:Allowcomments;

availablitity:AvailablitityEnum;

tags?:string[];

assetaFolderId?:string[];

createBy:Types.ObjectId;

likes?:Types.ObjectId[]

freezedAT?:Date
freeszeBy?:Types.ObjectId;

removeTags?:Types.ObjectId[];
restorAt?:Date;
restoreBy?:Types.ObjectId;
 
createAt?:Date;
updatadAt?:Date;

}
const postSchema =new Schema <IPost>({

content:{type:String, minlength:5,maxlength:500000,required:function(){
    return !this.attachements?.length
}},
attachements: [String],
assetaFolderId:{type:String,require},

availablitity:{type:String,enum:AvailablitityEnum,default:AvailablitityEnum.public},

allowcomments:{type:String,enum:Allowcomments,default:Allowcomments.allow},

tags:[{type:Schema.Types.ObjectId,ref:"User"}],
removeTags:[{type:Schema.Types.ObjectId,ref:"User"}],

likes:[{type:Schema.Types.ObjectId,ref:"User"}],

createBy:{type:Schema.Types.ObjectId,ref:"User",required:true},
restorAt:{type:Date},
restoreBy:{type:Schema.Types.ObjectId,ref:"User"},


},{timestamps:true,
    strictQuery:true
})

postSchema.pre(["findOne","findOneAndUpdate"],function(next){
const query =this.getQuery()
if(query.paranoid===false){
this.setQuery({...query})
}else{
    this.setQuery({...query,freezeAT:{$exists:false}})
}
    next()
})

export const postModel = models.post || model<IPost>("post",postSchema)
export type HPostDocument = HydratedDocument<IPost>;

