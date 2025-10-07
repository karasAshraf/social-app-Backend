"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.endpoint = void 0;
const User_models_1 = require("../../DB/model/User.models");
exports.endpoint = {
    profile: [User_models_1.RoleEnum.user, User_models_1.RoleEnum.admin]
};
