import { Router } from "express";
import userService from "./user.service";
import {authentcation, authorization } from "../../midleware/authentication.Middleware";
import { endpoint } from "./authorization";
import { validitionMiddlware } from "../../midleware/validation.midleware";
import * as vaildiators from "../users/user.validation"
import { TokenEnum } from "../../utils/secuirt/token.secuirt";
import  {cloudMulterUpload, fileValidation, storageEnum}  from "../../utils/multer/cloud.multer";
import chatController from "../chat/chat.controller"

const router = Router();
router.use("/:userId/chat",chatController)


router.get("/",authentcation(),authorization(endpoint.profile),userService.profile);
//,
router.post("/logout",authentcation(),validitionMiddlware(vaildiators.logout),userService.logout);

router.post("/:userId/send-friend-requset",authentcation(),validitionMiddlware(vaildiators.sendFriendRequset)
,userService.sendFriendRequset);


router.patch("/:requestId/accept-friend-request",authentcation(),validitionMiddlware(vaildiators.acceptFriendRequest)
,userService.acceptRequest);


router.post("/refreshToken",authentcation(TokenEnum.Refresh),userService.refreshTokenPoint);

// router.get("/dashhoard",authorization(endpoint.dashhbord),userService.dashhbord)
 router.patch("/:userId/change_role",authorization(endpoint.dashhbord),validitionMiddlware(vaildiators.chagneRole),userService.changeRole)



router.patch(
  "/fileUpload",
  authentcation(),
  cloudMulterUpload({
    validation: fileValidation.image,
    storageApproach: storageEnum.disk,
  }).single("image"),
  userService.profileImage
);
 

export default router;
