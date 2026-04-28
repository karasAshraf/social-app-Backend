"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getChatSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const validation_midleware_1 = require("../../midleware/validation.midleware");
exports.getChatSchema = {
    params: zod_1.default.strictObject({
        userId: validation_midleware_1.generalFieds.id
    })
};
