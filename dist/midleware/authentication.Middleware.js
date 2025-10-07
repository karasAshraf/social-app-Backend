"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorization = exports.authentcation = void 0;
const token_secuirt_1 = require("../utils/secuirt/token.secuirt");
const err_respons_1 = require("../utils/respons/err.respons");
const authentcation = (tokenType = token_secuirt_1.TokenEnum.access) => {
    return async (req, res, next) => {
        if (!req.headers.authorization) {
            throw new err_respons_1.BadReqExpcation("vaildition error", {
                key: "headers",
                issues: [{ path: "authorization", meesage: "missing authorization" }]
            });
        }
        const { user, decoded } = await (0, token_secuirt_1.decodedToken)({
            authorization: req.headers.authorization,
            tokenType
        });
        req.user = user,
            req.decoded = decoded;
        next();
    };
};
exports.authentcation = authentcation;
const authorization = (accassRoles = [], tokenType = token_secuirt_1.TokenEnum.access) => {
    return async (req, res, next) => {
        if (!req.headers.authorization) {
            throw new err_respons_1.BadReqExpcation("vaildition error", {
                key: "headers",
                issues: [{ path: "authorization", meesage: "missing authorization" }]
            });
        }
        const { user, decoded } = await (0, token_secuirt_1.decodedToken)({
            authorization: req.headers.authorization,
            tokenType
        });
        if ((!accassRoles.includes(user.role))) {
            throw new err_respons_1.ExpcationError("Not Authorizid Account", 403);
        }
        req.user = user,
            req.decoded = decoded;
        next();
    };
};
exports.authorization = authorization;
