"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.globalErrorHandaling = exports.confictExpcaption = exports.NotFountExpcation = exports.BadReqExpcation = exports.ExpcationError = void 0;
class ExpcationError extends Error {
    message;
    statusCode;
    cause;
    constructor(message, statusCode, cause) {
        super();
        this.message = message;
        this.statusCode = statusCode;
        this.cause = cause;
        this.name = this.constructor.name;
    }
}
exports.ExpcationError = ExpcationError;
class BadReqExpcation extends ExpcationError {
    constructor(message, cause) {
        super(message, 400, cause);
    }
}
exports.BadReqExpcation = BadReqExpcation;
class NotFountExpcation extends ExpcationError {
    constructor(message, cause) { super(message, 404, cause); }
}
exports.NotFountExpcation = NotFountExpcation;
class confictExpcaption extends ExpcationError {
    constructor(message, cause) { super(message, 409, cause); }
}
exports.confictExpcaption = confictExpcaption;
const globalErrorHandaling = (error, req, res, next) => {
    return res.status(error.statusCode || 500).json({
        err_message: error.message || "server Error",
        stack: process.env.MOOD === "development" ? error.stack : undefined,
        error,
    });
};
exports.globalErrorHandaling = globalErrorHandaling;
