"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.comparHash = exports.generateHash = void 0;
const bcrypt_1 = require("bcrypt");
const generateHash = async (plainTaxt, salt = Number(process.env.SALT)) => {
    return await (0, bcrypt_1.hash)(plainTaxt, salt);
};
exports.generateHash = generateHash;
const comparHash = async (plainTaxt, hash) => {
    return await (0, bcrypt_1.compare)(plainTaxt, hash);
};
exports.comparHash = comparHash;
