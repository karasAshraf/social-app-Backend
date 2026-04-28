"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatModel = exports.ChatSchema = exports.messageSchema = void 0;
const mongoose_1 = require("mongoose");
exports.messageSchema = new mongoose_1.Schema({
    content: {
        type: String,
        required: true,
        maxLength: 5000000,
        minLength: 2,
    },
    createBy: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
        ref: "User",
    },
}, { timestamps: true });
exports.ChatSchema = new mongoose_1.Schema({
    particponts: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            required: true,
            ref: "User",
        },
    ],
    createBy: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
        ref: "User",
    },
    group: String,
    group_image: String,
    roomId: {
        type: String,
        required: function () {
            return Boolean(this.group);
        },
    },
    messages: [exports.messageSchema],
}, {});
exports.ChatModel = mongoose_1.models.Chat || (0, mongoose_1.model)("Chat", exports.ChatSchema);
