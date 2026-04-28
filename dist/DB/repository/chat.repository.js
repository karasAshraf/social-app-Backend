"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatRepository = void 0;
const DB_repository_1 = require("./DB.repository");
class ChatRepository extends DB_repository_1.DataBaseRepositor {
    model;
    constructor(model) {
        super(model);
        this.model = model;
    }
}
exports.ChatRepository = ChatRepository;
