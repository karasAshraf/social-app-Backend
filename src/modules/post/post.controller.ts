import { Router } from "express";
import postService from "./post.service";
import { authentcation } from "../../midleware/authentication.Middleware";
import { cloudMulterUpload, fileValidation, storageEnum } from "../../utils/multer/cloud.multer";
import { validitionMiddlware } from "../../midleware/validation.midleware";
import * as  validition  from "../../modules/post/post.validation"

import { RouterComment } from "../comment/comment";
 const router = Router();
router.use("/:postId/comment", RouterComment)


router.post("/",authentcation(),
cloudMulterUpload({validation:fileValidation.image,storageApproach:storageEnum.disk}).single("attachement")
,postService.createPost)

router.patch("/",
authentcation(),
cloudMulterUpload({validation:fileValidation.image,storageApproach:storageEnum.disk}).array("attachement",2),
validitionMiddlware(validition.updatePost),
postService.updatePost
)


router.patch("/:postId/like",authentcation(),
validitionMiddlware(validition.likePost),postService.likePost)



export default router;