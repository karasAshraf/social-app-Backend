"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.likePost = void 0;
const zod_1 = require("zod");
const validation_midleware_1 = require("../../midleware/validation.midleware");
const post_model_1 = require("../../DB/model/post.model");
exports.likePost = {
    params: zod_1.z.strictObject({
        postId: validation_midleware_1.generalFieds.id
    }),
    query: zod_1.z.strictObject({
        action: zod_1.z.enum(post_model_1.LikeActionEnum).default(post_model_1.LikeActionEnum.like)
    })
};
