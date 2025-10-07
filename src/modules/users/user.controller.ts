import { Router } from "express";
import userService from "./user.service";
import {authentcation, authorization } from "../../midleware/authentication.Middleware";
import { endpoint } from "./authorization";
import { validitionMiddlware } from "../../midleware/validation.midleware";
import * as vaildiators from "../users/user.validation"
import { TokenEnum } from "../../utils/secuirt/token.secuirt";
import  {cloudMulterUpload, fileValidation, storageEnum}  from "../../utils/multer/cloud.multer";

const router = Router();
router.get("/",authorization(endpoint.profile),userService.profile);

router.post("/logout",authentcation(),validitionMiddlware(vaildiators.logout),userService.logout);

router.post("/refreshToken",authentcation(TokenEnum.Refresh),userService.refreshTokenPoint);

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
