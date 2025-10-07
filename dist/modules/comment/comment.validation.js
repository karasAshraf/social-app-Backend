"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.replyoncomment = exports.createComment = void 0;
const zod_1 = require("zod");
const validation_midleware_1 = require("../../midleware/validation.midleware");
exports.createComment = {
    params: zod_1.z.strictObject({ postId: validation_midleware_1.generalFieds.id }),
    body: zod_1.z.strictObject({
        tags: zod_1.z.array(validation_midleware_1.generalFieds.id).min(10).optional()
    })
};
exports.replyoncomment = {
    params: exports.createComment.params.extend({
        commentId: validation_midleware_1.generalFieds.id
    }),
    body: exports.createComment.body
};
