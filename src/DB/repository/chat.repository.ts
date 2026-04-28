import { DataBaseRepositor } from "./DB.repository";
import{ICaht as TDocument} from "../model/chat.model"
import { Model } from "mongoose";

export class ChatRepository  extends DataBaseRepositor<TDocument>{
    constructor(protected override readonly model:Model<TDocument>){
      super(model)
    }

}