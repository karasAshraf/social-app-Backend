
import  { Schema, Types ,model, models} from 'mongoose';
import { HydratedDocument } from 'mongoose';



export interface IFriendRequest{
   createBy:Types.ObjectId;
   sendTo:Types.ObjectId;
   acceptedAT:Date;
createAt?:Date;
updatadAt?:Date;

}
const friendsRequestSchema =new Schema <IFriendRequest>({
createBy:{type:Schema.Types.ObjectId,ref:"User",required:true},

sendTo:{type:Schema.Types.ObjectId,ref:"User",required:true},

 acceptedAT:Date  


},{timestamps:true,
    strictQuery:true
})

friendsRequestSchema.pre(["findOne","findOneAndUpdate"],function(next){
const query =this.getQuery()
if(query.paranoid===false){
this.setQuery({...query})
}else{
    this.setQuery({...query,freezeAT:{$exists:false}})
}
    next()
})

export const friendsRequestModel = models.FriendRequest || model<IFriendRequest>("FriendRequest",friendsRequestSchema)
export type HFriendRequsetDocument = HydratedDocument<IFriendRequest>;

