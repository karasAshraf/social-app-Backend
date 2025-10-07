"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepository = void 0;
const DB_repository_1 = require("./DB.repository");
const err_respons_1 = require("../../utils/respons/err.respons");
class UserRepository extends DB_repository_1.DataBaseRepositor {
    model;
    constructor(model) {
        super(model);
        this.model = model;
    }
    async createUser({ data, options }) {
        const [user] = await this.create({ data, options }) || [];
        if (!user) {
            throw new err_respons_1.BadReqExpcation("fail to create this user");
        }
        return user;
    }
}
exports.UserRepository = UserRepository;
