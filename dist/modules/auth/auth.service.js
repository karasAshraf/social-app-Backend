"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const hash_secuirt_1 = require("../../utils/secuirt/hash.secuirt");
const User_models_1 = require("../../DB/model/User.models");
const user_repository_1 = require("../../DB/repository/user.repository");
const err_respons_1 = require("../../utils/respons/err.respons");
const otp_1 = require("../../utils/otp");
const Email_event_1 = require("../../utils/event/Email.event");
const token_secuirt_1 = require("../../utils/secuirt/token.secuirt");
const google_auth_library_1 = require("google-auth-library");
class authentcation {
    userModel = new user_repository_1.UserRepository(User_models_1.UserModel);
    constructor() { }
    async verfyGmailAccont(idToken) {
        const client = new google_auth_library_1.OAuth2Client(process.env.WEB_CLIENT_ID);
        const ticket = await client.verifyIdToken({
            idToken,
            audience: process.env.WEB_CLIENT_ID?.split(",") || [],
        });
        const payload = ticket.getPayload();
        if (!payload?.email_verified) {
            throw new err_respons_1.BadReqExpcation("Fial to verify this google account");
        }
        return payload;
    }
    signupWithgmail = async (req, res) => {
        const { idToken } = req.body;
        const { email, family_name, given_name, picture } = await this.verfyGmailAccont(idToken);
        const user = await this.userModel.findOne({
            filter: { email }
        });
        if (user) {
            if (user.provider === User_models_1.providerEnum.google) {
                return await this.logWithGmail(req, res);
            }
            throw new err_respons_1.confictExpcaption("Email Exist With Provider");
        }
        const [newUser] = await this.userModel.create({
            data: [{ firstName: given_name,
                    lastName: family_name,
                    porfileImage: picture,
                    confirmedAt: true }]
        }) || [];
        if (!newUser) {
            throw new err_respons_1.ExpcationError("fail to signup with gmail try agiane", 404);
        }
        const credentails = await (0, token_secuirt_1.createLoginCredentials)(newUser);
        return res.status(201).json({ message: "Done", date: { credentails } });
    };
    logWithGmail = async (req, res) => {
        const { idToken } = req.body;
        const { email } = await this.verfyGmailAccont(idToken);
        const user = await this.userModel.findOne({
            filter: { email,
                provider: User_models_1.providerEnum.google
            }
        });
        if (!user) {
            throw new err_respons_1.confictExpcaption("Email Not Exist ");
        }
        const credentails = await (0, token_secuirt_1.createLoginCredentials)(user);
        return res.json({ message: "Done", date: { credentails } });
    };
    signup = async (req, res) => {
        let { username, email, password } = req.body;
        const checkUserExist = await this.userModel.findOne({
            filter: { email },
            select: "email",
            options: {
                lean: true
            }
        });
        if (checkUserExist?._id) {
            throw new err_respons_1.confictExpcaption("User Exist");
        }
        const otp = (0, otp_1.generatOTPeNumber)();
        const user = await this.userModel.createUser({
            data: [{
                    username,
                    email,
                    password,
                    confirmEmailOtp: `${otp}`,
                }]
        });
        Email_event_1.emailEvent.emit("Confirm Email", {
            to: email,
            otp
        });
        return res.status(201).json({ message: "Done", data: { user } });
    };
    confirmEmail = async (req, res) => {
        const { email, otp } = req.body;
        const user = await this.userModel.findOne({
            filter: {
                email,
                confirmEmailOtp: { $exists: true, $ne: null },
                confirmedAt: true
            }
        });
        console.log(user);
        if (!user) {
            throw new err_respons_1.BadReqExpcation("User not exist");
        }
        if (!(await (0, hash_secuirt_1.comparHash)(otp, user.confirmEmailOtp))) {
            throw new err_respons_1.BadReqExpcation("OTP not matching to confirmation");
        }
        await this.userModel.findOne({
            filter: {
                email,
                confirmEmailOtp: { $exists: true, $ne: null },
                confirmedAt: { $exists: false }
            }
        });
        return res.status(200).json({ message: "Done confirmation Email" });
    };
    login = async (req, res) => {
        const { email, password } = req.body;
        const user = await this.userModel.findOne({
            filter: { email }
        });
        if (!user) {
            throw new err_respons_1.NotFountExpcation("In_vaild login data");
        }
        if (!user.confirmedAt) {
            throw new err_respons_1.BadReqExpcation("verfiy your account first");
        }
        if (!(await (0, hash_secuirt_1.comparHash)(password, user.password))) {
            throw new err_respons_1.NotFountExpcation("password Not matching");
        }
        const credentialsToken = await (0, token_secuirt_1.createLoginCredentials)(user);
        return res.status(200).json({ message: "Done", data: { credentialsToken } });
    };
    sendForgotCode = async (req, res) => {
        const { email } = req.body;
        const user = await this.userModel.findOne({
            filter: { email, provider: User_models_1.providerEnum.system,
                confirmedAt: { $exists: true }
            }
        });
        if (!user) {
            throw new err_respons_1.NotFountExpcation("In_vaild Account  ");
        }
        const otp = (0, otp_1.generatOTPeNumber)();
        const Result = await this.userModel.updataOne({
            filter: { email },
            update: {
                resertPasswordOtp: await (0, hash_secuirt_1.generateHash)(String(otp))
            }
        });
        console.log("Update Result:", Result);
        if (!Result) {
            throw new err_respons_1.BadReqExpcation("fail to send Code please try again");
        }
        Email_event_1.emailEvent.emit("ResetPassword", { to: email, otp });
        return res.status(200).json({ message: "Done" });
    };
    verifyforgotPassword = async (req, res) => {
        const { email, otp } = req.body;
        const user = await this.userModel.findOne({
            filter: { email,
                provider: User_models_1.providerEnum.system,
                resertPasswordOtp: { $exists: true }
            }
        });
        if (!user) {
            throw new err_respons_1.NotFountExpcation("In_vaild Account  ");
        }
        if (!(await (0, hash_secuirt_1.comparHash)(otp, user.resertPasswordOtp))) {
            throw new err_respons_1.BadReqExpcation("Invald Otp", 404);
        }
        return res.status(200).json({ message: "Done" });
    };
    resetFrogotPassword = async (req, res) => {
        const { email, otp, password } = req.body;
        const user = await this.userModel.findOne({
            filter: {
                email,
                provider: User_models_1.providerEnum.system,
                resertPasswordOtp: { $exists: true }
            }
        });
        ;
        if (!user) {
            throw new err_respons_1.BadReqExpcation("user Not Exist");
        }
        const isValid = await (0, hash_secuirt_1.comparHash)(String(otp), user.resertPasswordOtp);
        if (!isValid) {
            throw new err_respons_1.BadReqExpcation("Invalid Otp", 404);
        }
        const result = await this.userModel.updataOne({
            filter: { email },
            update: {
                password: await (0, hash_secuirt_1.generateHash)(password),
                chengeCredentialTime: new Date(),
                $unset: { resertPasswordOtp: 1 }
            }
        });
        console.log(result, "result");
        if (result.matchedCount === 0) {
            throw new err_respons_1.NotFountExpcation("In_vaild Account");
        }
        return res.status(200).json({ message: "Done" });
    };
}
exports.default = new authentcation();
