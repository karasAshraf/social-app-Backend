import { connect } from "mongoose"
import { UserModel } from "./model/User.models";
const connectDB =async():Promise<void>=>{

try {
    
    const result=await connect(process.env.DB_URI as string)
    
    console.log(result.model);
 await UserModel.syncIndexes()
    console.log("conneced  susseccfull DB ");
    
    

} catch (error) {
    
    console.log("Fial to connected DB");
    
}

console.log("DB_URI:", process.env.DB_URI)

}
export default connectDB