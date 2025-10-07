"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resetFrogotPassword = exports.verfyforgotPassword = exports.forgetPassword = exports.signupWithgmail = exports.confirmEmail = exports.signup = exports.login = void 0;
const zod_1 = require("zod");
const validation_midleware_1 = require("../../midleware/validation.midleware");
exports.login = {
    body: zod_1.z.object({
        email: validation_midleware_1.generalFieds.email,
        password: validation_midleware_1.generalFieds.password,
        confirmPassword: validation_midleware_1.generalFieds.confirmPassword
    })
};
exports.signup = {
    body: exports.login.body.extend({
        username: validation_midleware_1.generalFieds.username,
    }).refine((data) => {
        return data.confirmPassword === data.password;
    }, {
        error: "password misMatch confirmPassword"
    })
};
exports.confirmEmail = {
    body: zod_1.z.strictObject({
        email: validation_midleware_1.generalFieds.email,
        otp: validation_midleware_1.generalFieds.otp
    })
};
exports.signupWithgmail = {
    body: zod_1.z.strictObject({
        idToken: zod_1.z.string()
    })
};
exports.forgetPassword = {
    body: zod_1.z.strictObject({
        email: validation_midleware_1.generalFieds.email
    })
};
exports.verfyforgotPassword = {
    body: exports.forgetPassword.body.extend({
        otp: validation_midleware_1.generalFieds.otp
    })
};
exports.resetFrogotPassword = {
    body: exports.verfyforgotPassword.body.extend({
        password: validation_midleware_1.generalFieds.password
    })
};
