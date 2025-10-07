"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentRepository = void 0;
const DB_repository_1 = require("./DB.repository");
class CommentRepository extends DB_repository_1.DataBaseRepositor {
    model;
    constructor(model) {
        super(model);
        this.model = model;
    }
}
exports.CommentRepository = CommentRepository;
