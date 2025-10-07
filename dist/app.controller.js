"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_path_1 = require("node:path");
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)({ path: (0, node_path_1.resolve)("./config/.env.development") });
const express_1 = __importDefault(require("express"));
const modules_1 = require("./modules");
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const express_rate_limit_1 = require("express-rate-limit");
const err_respons_1 = require("./utils/respons/err.respons");
const connections_DB_1 = __importDefault(require("./DB/connections.DB"));
const rateLimiter = (0, express_rate_limit_1.rateLimit)({
    windowMs: 60 * 6000,
    limit: 2000,
    message: "Too many requste trin agin please",
    statusCode: 229
});
const bootStrap = async () => {
    const port = process.env.PORT || 5000;
    const app = (0, express_1.default)();
    app.use((0, cors_1.default)());
    app.use(express_1.default.json());
    app.use((0, helmet_1.default)());
    app.use(rateLimiter);
    await (0, connections_DB_1.default)();
    app.use("/auth", modules_1.authRouter);
    app.use("/users", modules_1.userRouter);
    app.use("/posts", modules_1.postRouter);
    app.get("/", (req, res) => {
        return res.json({ message: `wolcom the appcation ${process.env.APPLCATION} develor eng karas` });
    });
    app.all("{*dummy}", (req, res) => {
        return res.json({ message: "In _vaild Routing app" });
    });
    app.use(err_respons_1.globalErrorHandaling);
    app.listen(port, () => {
        console.log(`Server is Runing ${port}`);
    });
};
exports.default = bootStrap;
