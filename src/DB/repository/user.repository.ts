import { CreateOptions,HydratedDocument, Model } from "mongoose";
import { IUser as TDocument } from "../model/User.models";
import { DataBaseRepositor } from "./DB.repository";
import {BadReqExpcation} from "../../utils/respons/err.respons"



export class UserRepository extends DataBaseRepositor<TDocument>{

    constructor(protected override readonly model:Model<TDocument>){
        super(model)
    }
    async createUser({data,options}:{data:Partial<TDocument>[],options?:CreateOptions|undefined})
    :Promise<HydratedDocument<TDocument>> {
 const [user] =await this.create({data,options})||[]
    if(!user){
        throw new BadReqExpcation("fail to create this user")
    }
    return user

}
}