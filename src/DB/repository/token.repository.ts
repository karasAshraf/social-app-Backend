import { DataBaseRepositor } from "./DB.repository";
import{IToken as TDocument} from "../model/token.Model"
import { Model } from "mongoose";

export class TokenRepository  extends DataBaseRepositor<TDocument>{
    constructor(protected override readonly model:Model<TDocument>){
      super(model)
    }

}