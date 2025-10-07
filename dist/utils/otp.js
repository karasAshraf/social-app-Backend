"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generatOTPeNumber = void 0;
const generatOTPeNumber = () => {
    return Math.floor(Math.random() * (999999 - 100000 + 1));
};
exports.generatOTPeNumber = generatOTPeNumber;
