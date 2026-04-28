
import { Router } from "express";
import { authentcation, authorization } from "../../midleware/authentication.Middleware";
import {endPoint} from "../chat/chat.authorizrtion"
import * as  vaildoators from "./chat.vaildation"
import { validitionMiddlware } from "../../midleware/validation.midleware";
import ChatService from "../chat/chat.service"
const router:Router= Router({mergeParams:true})


router.get("/",authentcation(),authorization(endPoint.getChat),
validitionMiddlware(vaildoators.getChatSchema),ChatService.getChat)


export default router