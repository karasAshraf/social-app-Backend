"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generalFieds = exports.validitionMiddlware = void 0;
const err_respons_1 = require("../utils/respons/err.respons");
const zod_1 = require("zod");
const validitionMiddlware = (schema) => {
    return (req, res, next) => {
        const validationError = [];
        for (const key of Object.keys(schema)) {
            if (!schema[key])
                continue;
            const validationResult = schema[key]?.safeParse(req[key]);
            if (!validationResult?.success) {
                const error = validationResult?.error;
                validationError.push({
                    key,
                    issue: error.issues.map(issue => ({
                        message: issue.message,
                        path: issue.path.join(".")
                    }))
                });
            }
        }
        if (validationError.length) {
            throw new err_respons_1.BadReqExpcation("validation Error", { validationError });
        }
        next();
    };
};
exports.validitionMiddlware = validitionMiddlware;
exports.generalFieds = {
    username: zod_1.z.string().min(2).max(20),
    email: zod_1.z.email(),
    password: zod_1.z.string()
        .regex(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{8,}$/, "Password must be at least 8 characters, contain an uppercase, a lowercase, and a number"),
    otp: zod_1.z.string().regex(/^\d{6}$/),
    confirmPassword: zod_1.z.string(),
    id: zod_1.z.string()
};
