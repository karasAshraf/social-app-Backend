"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.friendsRequestModel = void 0;
const mongoose_1 = require("mongoose");
const friendsRequestSchema = new mongoose_1.Schema({
    createBy: { type: mongoose_1.Schema.Types.ObjectId, ref: "User", required: true },
    sendTo: { type: mongoose_1.Schema.Types.ObjectId, ref: "User", required: true },
    acceptedAT: Date
}, { timestamps: true,
    strictQuery: true
});
friendsRequestSchema.pre(["findOne", "findOneAndUpdate"], function (next) {
    const query = this.getQuery();
    if (query.paranoid === false) {
        this.setQuery({ ...query });
    }
    else {
        this.setQuery({ ...query, freezeAT: { $exists: false } });
    }
    next();
});
exports.friendsRequestModel = mongoose_1.models.FriendRequest || (0, mongoose_1.model)("FriendRequest", friendsRequestSchema);
