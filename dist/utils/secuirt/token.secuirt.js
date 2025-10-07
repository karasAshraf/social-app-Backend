"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createRevokeToken = exports.decodedToken = exports.createLoginCredentials = exports.getSingature = exports.detectsignatureLevel = exports.verfiyToken = exports.generateToken = exports.LogoutEnum = exports.TokenEnum = exports.signatureLevelEnum = void 0;
const uuid_1 = require("uuid");
const jsonwebtoken_1 = require("jsonwebtoken");
const User_models_1 = require("../../DB/model/User.models");
const err_respons_1 = require("../respons/err.respons");
const user_repository_1 = require("../../DB/repository/user.repository");
const token_repository_1 = require("../../DB/repository/token.repository");
const token_Model_1 = require("../../DB/model/token.Model");
var signatureLevelEnum;
(function (signatureLevelEnum) {
    signatureLevelEnum["Bearer"] = "Bearer";
    signatureLevelEnum["admin"] = "admin";
})(signatureLevelEnum || (exports.signatureLevelEnum = signatureLevelEnum = {}));
var TokenEnum;
(function (TokenEnum) {
    TokenEnum["access"] = "access";
    TokenEnum["Refresh"] = "Refresh";
})(TokenEnum || (exports.TokenEnum = TokenEnum = {}));
var LogoutEnum;
(function (LogoutEnum) {
    LogoutEnum["only"] = "only";
    LogoutEnum["all"] = "all";
})(LogoutEnum || (exports.LogoutEnum = LogoutEnum = {}));
const generateToken = ({ payload, secret = process.env.ACCESS_USER_TOKEN_SIGNTURE, options = { expiresIn: Number(process.env.ACCESS_TOKEN_EXPIRES_IN) } }) => {
    return (0, jsonwebtoken_1.sign)(payload, secret, options);
};
exports.generateToken = generateToken;
const verfiyToken = async ({ token, secret = process.env.ACCESS_USER_TOKEN_SIGNTURE }) => {
    return (0, jsonwebtoken_1.verify)(token, secret);
};
exports.verfiyToken = verfiyToken;
const detectsignatureLevel = async (role = User_models_1.RoleEnum.user) => {
    let signatures = signatureLevelEnum.Bearer;
    switch (role) {
        case User_models_1.RoleEnum.admin:
            signatures = signatureLevelEnum.admin;
            break;
        default:
            signatures = signatureLevelEnum.Bearer;
            break;
    }
    return signatures;
};
exports.detectsignatureLevel = detectsignatureLevel;
const getSingature = async (signatureLevel = signatureLevelEnum.Bearer) => {
    let signatures = {
        accass_signature: "",
        refresh_signature: ""
    };
    switch (signatureLevel) {
        case signatureLevelEnum.admin:
            signatures.accass_signature = process.env.ACCESS_ADMIN_TOKEN_SIGNTURE;
            signatures.refresh_signature = process.env.REFRESH_ADMIN_TOKEN_SIGNTURE;
            break;
        default:
            signatures.accass_signature = process.env.ACCESS_USER_TOKEN_SIGNTURE,
                signatures.refresh_signature = process.env.REFRESH_USER_TOKEN_SIGNTURE;
            break;
    }
    return signatures;
};
exports.getSingature = getSingature;
const createLoginCredentials = async (user) => {
    const signatureLevel = await (0, exports.detectsignatureLevel)(user.role);
    const signatures = await (0, exports.getSingature)(signatureLevel);
    const jwtid = (0, uuid_1.v4)();
    const accass_token = (0, exports.generateToken)({
        payload: { _id: user._id },
        secret: signatures.accass_signature,
        options: { expiresIn: Number(process.env.ACCESS_TOKEN_EXPIRES_IN), jwtid }
    });
    const refresh_token = (0, exports.generateToken)({
        payload: { _id: user._id },
        secret: signatures.refresh_signature,
        options: { expiresIn: Number(process.env.REFRESH_TOKEN_EXPIRES_IN), jwtid }
    });
    return { accass_token, refresh_token };
};
exports.createLoginCredentials = createLoginCredentials;
const decodedToken = async ({ authorization, tokenType = TokenEnum.access }) => {
    const userModel = new user_repository_1.UserRepository(User_models_1.UserModel);
    const tokenModel = new token_repository_1.TokenRepository(token_Model_1.TokenModel);
    const [prefix, token] = authorization.split(" ");
    if (!prefix || !token) {
        throw new err_respons_1.ExpcationError("not matching Prefix", 403);
    }
    const signature = await (0, exports.getSingature)(prefix);
    const decoded = await (0, exports.verfiyToken)({
        token,
        secret: tokenType === TokenEnum.Refresh ? signature.refresh_signature : signature.accass_signature
    });
    if (!decoded?._id || !decoded?.iat) {
        throw new err_respons_1.BadReqExpcation("invaild Payload Token");
    }
    if (await tokenModel.findOne({ filter: { jti: decoded.jti } })) {
        throw new err_respons_1.ExpcationError("Invaild or old Login Credartial", 403);
    }
    const user = await userModel.findOne({
        filter: { _id: decoded }
    });
    if (!user) {
        throw new err_respons_1.NotFountExpcation("User Not Fount");
    }
    if ((user.chengeCredentialTime?.getTime() || 0) > decoded.iat * 1000) {
        throw new err_respons_1.ExpcationError("Invaild or old Login Credartial", 403);
    }
    return { user, decoded };
};
exports.decodedToken = decodedToken;
const createRevokeToken = async (decoded) => {
    const tokenModel = new token_repository_1.TokenRepository(token_Model_1.TokenModel);
    const [result] = await tokenModel.create({
        data: [{
                jti: decoded?.jti,
                expirenIn: decoded?.iat
                    + Number(process.env.REFRESH_TOKEN_EXPIRES_IN),
                userId: decoded?._id
            }],
    }) || [];
    if (!result) {
        throw new err_respons_1.BadReqExpcation("fail to revoke this token");
    }
};
exports.createRevokeToken = createRevokeToken;
