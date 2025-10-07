"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.commentModel = void 0;
const mongoose_1 = require("mongoose");
const postSchema = new mongoose_1.Schema({
    content: { type: String, minlength: 5, maxlength: 500000, required: function () {
            return !this.attachements?.length;
        } },
    tags: [{ type: mongoose_1.Schema.Types.ObjectId, ref: "User" }],
    likes: [{ type: mongoose_1.Schema.Types.ObjectId, ref: "User" }],
    createBy: { type: mongoose_1.Schema.Types.ObjectId, ref: "User", required: true },
    postId: { type: mongoose_1.Schema.Types.ObjectId, ref: "User", required: true },
    commentId: { type: mongoose_1.Schema.Types.ObjectId, ref: "User", required: true },
    restorAt: { type: Date },
    restoreBy: { type: mongoose_1.Schema.Types.ObjectId, ref: "User" },
}, { timestamps: true,
    strictQuery: true
});
postSchema.pre(["findOne", "findOneAndUpdate"], function (next) {
    const query = this.getQuery();
    if (query.paranoid === false) {
        this.setQuery({ ...query });
    }
    else {
        this.setQuery({ ...query, freezeAT: { $exists: false } });
    }
    next();
});
exports.commentModel = mongoose_1.models.comment || (0, mongoose_1.model)("post", postSchema);
