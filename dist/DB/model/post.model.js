"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postModel = exports.LikeActionEnum = exports.AvailablitityEnum = exports.Allowcomments = void 0;
const mongoose_1 = require("mongoose");
var Allowcomments;
(function (Allowcomments) {
    Allowcomments["allow"] = "allow";
    Allowcomments["dany"] = "deny";
})(Allowcomments || (exports.Allowcomments = Allowcomments = {}));
var AvailablitityEnum;
(function (AvailablitityEnum) {
    AvailablitityEnum["public"] = "public";
    AvailablitityEnum["friends"] = "friends";
    AvailablitityEnum["onlyme"] = "onlyme";
})(AvailablitityEnum || (exports.AvailablitityEnum = AvailablitityEnum = {}));
var LikeActionEnum;
(function (LikeActionEnum) {
    LikeActionEnum["like"] = "like";
    LikeActionEnum["unlike"] = "unlike";
})(LikeActionEnum || (exports.LikeActionEnum = LikeActionEnum = {}));
const postSchema = new mongoose_1.Schema({
    content: { type: String, minlength: 5, maxlength: 500000, required: function () {
            return !this.attachements?.length;
        } },
    attachements: [String],
    assetaFolderId: { type: String, require },
    availablitity: { type: String, enum: AvailablitityEnum, default: AvailablitityEnum.public },
    allowcomments: { type: String, enum: Allowcomments, default: Allowcomments.allow },
    tags: [{ type: mongoose_1.Schema.Types.ObjectId, ref: "User" }],
    likes: [{ type: mongoose_1.Schema.Types.ObjectId, ref: "User" }],
    createBy: { type: mongoose_1.Schema.Types.ObjectId, ref: "User", required: true },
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
exports.postModel = mongoose_1.models.post || (0, mongoose_1.model)("post", postSchema);
