"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.endPoint = void 0;
const User_models_1 = require("../../DB/model/User.models");
exports.endPoint = {
    getChat: [User_models_1.RoleEnum.user, User_models_1.RoleEnum.admin, User_models_1.RoleEnum.superAdmin]
};
