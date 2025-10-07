"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendEmail = void 0;
const nodemailer_1 = require("nodemailer");
const err_respons_1 = require("../respons/err.respons");
const sendEmail = async (data) => {
    if (!data.html && !data.attachments?.length && !data.text) {
        throw new err_respons_1.BadReqExpcation("missing Email content");
    }
    const transporter = (0, nodemailer_1.createTransport)({
        service: "gmail",
        auth: {
            user: process.env.EMAIL,
            pass: process.env.PASSWORD,
        },
    });
    await transporter.sendMail({
        ...data,
        from: `"karas SoftWare Engneer" <${process.env.EMAIL}>`,
    });
};
exports.sendEmail = sendEmail;
