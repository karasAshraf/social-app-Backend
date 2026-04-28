
import { Router } from "express";
import authService from "./auth.service";
import { validitionMiddlware } from "../../midleware/validation.midleware";
import *as validtors from "./auth.validation"
const router= Router()

router.post("/signup",validitionMiddlware(validtors.signup),authService.signup)
router.patch("/confirm_Email",validitionMiddlware(validtors.confirmEmail),authService.confirmEmail)

router.post("/signup/gmail",validitionMiddlware(validtors.signupWithgmail),authService.signupWithgmail)
router.post("/login/gmail",validitionMiddlware(validtors.signupWithgmail),authService.logWithGmail)

router.post("/login",validitionMiddlware(validtors.login),authService.login)
router.patch("/send-reset-password",validitionMiddlware(validtors.forgetPassword),authService.sendForgotCode);

router.patch("/verify-Forgotpassword",validitionMiddlware(validtors.verfyforgotPassword),authService.verifyforgotPassword);
router.patch("/reset-forgotPasseord",validitionMiddlware(validtors.resetFrogotPassword),authService.resetFrogotPassword);


export default router