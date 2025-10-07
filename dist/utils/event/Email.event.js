"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.emailEvent = void 0;
const node_events_1 = require("node:events");
const verfy_templete_1 = require("../email/verfy.templete");
const send_Email_1 = require("../email/send.Email");
exports.emailEvent = new node_events_1.EventEmitter();
exports.emailEvent.on("Confirm Email", async (data) => {
    try {
        data.subject = "Confirm Email",
            data.html = (0, verfy_templete_1.verifyEmail)({
                otp: data.otp,
                title: "confirm Email"
            });
        await (0, send_Email_1.sendEmail)(data);
    }
    catch (error) {
        console.log("Fail confirm Send Email", error);
    }
});
exports.emailEvent.on("ResetPassword", async (data) => {
    try {
        data.subject = "ResetPassword",
            data.html = (0, verfy_templete_1.verifyEmail)({
                otp: data.otp,
                title: "Send Code"
            });
        await (0, send_Email_1.sendEmail)(data);
    }
    catch (error) {
        console.log("Fail confirm Send Email", error);
    }
});
