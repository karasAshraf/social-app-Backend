"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TokenRepository = void 0;
const DB_repository_1 = require("./DB.repository");
class TokenRepository extends DB_repository_1.DataBaseRepositor {
    model;
    constructor(model) {
        super(model);
        this.model = model;
    }
}
exports.TokenRepository = TokenRepository;
