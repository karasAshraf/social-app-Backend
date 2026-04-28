
import { Router } from "express";
import { authentcation } from "../../midleware/authentication.Middleware";
import { cloudMulterUpload, fileValidation } from "../../utils/multer/cloud.multer";
import commentService from "./comment.service";
import *as validortion from "./comment.validation"
import { validitionMiddlware } from "../../midleware/validation.midleware";
const router=Router({mergeParams:true})

router.post(
  "/",
  authentcation(),
  cloudMulterUpload({ validation: fileValidation.image }).array("attachments"),
  validitionMiddlware(validortion.createComment),
  commentService.createComment
);



router.post("/:commentId/reply",authentcation(),validitionMiddlware(validortion.replyoncomment),cloudMulterUpload({validation:fileValidation.image})
.array("attachments"),commentService.replyonComment)


export default router