import { DataBaseRepositor } from "./DB.repository";
import{ IFriendRequest as TDocument} from "../model/friendRequset"
import { Model } from "mongoose";

export class friendRequestRepository  extends DataBaseRepositor<TDocument>{
    constructor(protected override readonly model:Model<TDocument>){
      super(model)
    }

}