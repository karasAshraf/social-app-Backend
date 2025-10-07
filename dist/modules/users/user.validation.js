"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logout = void 0;
const zod_1 = require("zod");
const token_secuirt_1 = require("../../utils/secuirt/token.secuirt");
exports.logout = {
    body: zod_1.z.strictObject({
        flag: zod_1.z.enum(token_secuirt_1.LogoutEnum).default(token_secuirt_1.LogoutEnum.only)
    })
};
