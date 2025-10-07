"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_service_1 = __importDefault(require("./user.service"));
const authentication_Middleware_1 = require("../../midleware/authentication.Middleware");
const authorization_1 = require("./authorization");
const validation_midleware_1 = require("../../midleware/validation.midleware");
const vaildiators = __importStar(require("../users/user.validation"));
const token_secuirt_1 = require("../../utils/secuirt/token.secuirt");
const cloud_multer_1 = require("../../utils/multer/cloud.multer");
const router = (0, express_1.Router)();
router.get("/", (0, authentication_Middleware_1.authorization)(authorization_1.endpoint.profile), user_service_1.default.profile);
router.post("/logout", (0, authentication_Middleware_1.authentcation)(), (0, validation_midleware_1.validitionMiddlware)(vaildiators.logout), user_service_1.default.logout);
router.post("/refreshToken", (0, authentication_Middleware_1.authentcation)(token_secuirt_1.TokenEnum.Refresh), user_service_1.default.refreshTokenPoint);
router.patch("/fileUpload", (0, authentication_Middleware_1.authentcation)(), (0, cloud_multer_1.cloudMulterUpload)({
    validation: cloud_multer_1.fileValidation.image,
    storageApproach: cloud_multer_1.storageEnum.disk,
}).single("image"), user_service_1.default.profileImage);
exports.default = router;
