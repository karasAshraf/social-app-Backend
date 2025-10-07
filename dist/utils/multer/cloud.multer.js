"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.cloudMulterUpload = exports.fileValidation = exports.storageEnum = void 0;
const multer_1 = __importDefault(require("multer"));
const err_respons_1 = require("../respons/err.respons");
const path_1 = __importDefault(require("path"));
const uuid_1 = require("uuid");
const fs_1 = __importDefault(require("fs"));
const uploadPath = path_1.default.join(__dirname, "../uploads");
if (!fs_1.default.existsSync(uploadPath)) {
    fs_1.default.mkdirSync(uploadPath, { recursive: true });
}
var storageEnum;
(function (storageEnum) {
    storageEnum["memory"] = "memory";
    storageEnum["disk"] = "disk";
})(storageEnum || (exports.storageEnum = storageEnum = {}));
exports.fileValidation = {
    image: ["image/jpeg", "image/png", "image/jpg"],
    video: ["video/mp4", "video/mkv", "video/quicktime"],
};
const cloudMulterUpload = ({ storageApproach = storageEnum.memory, validation = [], maxSize = 2, }) => {
    const storage = storageApproach === storageEnum.memory
        ? multer_1.default.memoryStorage()
        : multer_1.default.diskStorage({
            destination: uploadPath,
            filename: (req, file, cb) => {
                cb(null, `${(0, uuid_1.v4)()}-${file.originalname}`);
            },
        });
    function fileFilter(req, file, cb) {
        if (!validation.includes(file.mimetype)) {
            return cb(new err_respons_1.BadReqExpcation("Validation Error", {
                validationError: [
                    {
                        key: "file",
                        issue: [{ path: "file", message: "Invalid file format" }],
                    },
                ],
            }));
        }
        cb(null, true);
    }
    return (0, multer_1.default)({
        storage,
        limits: { fileSize: maxSize * 1024 * 1024 },
        fileFilter,
    });
};
exports.cloudMulterUpload = cloudMulterUpload;
