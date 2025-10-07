"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const token_secuirt_1 = require("../../utils/secuirt/token.secuirt");
const User_models_1 = require("../../DB/model/User.models");
const user_repository_1 = require("../../DB/repository/user.repository");
const token_repository_1 = require("../../DB/repository/token.repository");
const token_Model_1 = require("../../DB/model/token.Model");
class UserService {
    tokenModel = new token_repository_1.TokenRepository(token_Model_1.TokenModel);
    userModel = new user_repository_1.UserRepository(User_models_1.UserModel);
    profile = async (req, res) => {
        res.json({
            message: "Done",
            data: { user: req.user?._id, decoded: req.decoded?._iat }
        });
    };
    profileImage = async (req, res) => {
        res.status(201).json({
            message: "Done",
            data: { file: req.file }
        });
    };
    logout = async (req, res) => {
        const { flag } = req.body;
        let statusCode = 200;
        const update = {};
        switch (flag) {
            case token_secuirt_1.LogoutEnum.all:
                update.chengeCredentialTime = new Date();
                break;
            default:
                await (0, token_secuirt_1.createRevokeToken)(req.decoded);
                statusCode = 201;
                break;
        }
        await this.userModel.updataOne({
            filter: { _id: req.decoded?._id },
            update
        });
        res.status(statusCode).json({
            message: "Done",
        });
    };
    refreshTokenPoint = async (req, res) => {
        const credetails = await (0, token_secuirt_1.createLoginCredentials)(req.user);
        await (0, token_secuirt_1.createRevokeToken)(req.decoded);
        return res.status(201).json({ message: "Done", data: { credetails } });
    };
}
exports.default = new UserService();
