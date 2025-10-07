"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const User_models_1 = require("./model/User.models");
const connectDB = async () => {
    try {
        const result = await (0, mongoose_1.connect)(process.env.DB_URI);
        console.log(result.model);
        await User_models_1.UserModel.syncIndexes();
        console.log("conneced  susseccfull DB ");
    }
    catch (error) {
        console.log("Fial to connected DB");
    }
    console.log("DB_URI:", process.env.DB_URI);
};
exports.default = connectDB;
