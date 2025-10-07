import { JwtPayload } from "jsonwebtoken";
import { HUserDocumet, IUser } from "../../DB/model/User.models";

declare module "express-serve-static-core"{
    interface Request {
        user?: HUserDocumet<IUser>;
        decoded?: JwtPayload;
    }
}