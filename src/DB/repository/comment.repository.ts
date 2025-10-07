import { DataBaseRepositor } from "./DB.repository";
import{ IComment as TDocument} from "../model/comment"
import { Model } from "mongoose";

export class CommentRepository  extends DataBaseRepositor<TDocument>{
    constructor(protected override readonly model:Model<TDocument>){
      super(model)
    }

}