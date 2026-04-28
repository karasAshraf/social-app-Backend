"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.intialiaze = void 0;
const socket_io_1 = require("socket.io");
const token_secuirt_1 = require("../utils/secuirt/token.secuirt");
const err_respons_1 = require("../utils/respons/err.respons");
const chat_gatway_1 = require("../modules/chat/chat.gatway");
const intialiaze = (httpServer) => {
    const io = new socket_io_1.Server(httpServer, {
        cors: {
            origin: "*"
        }
    });
    const connectionSocket = new Map();
    io.use(async (socket, next) => {
        try {
            const { user, decoded } = await (0, token_secuirt_1.decodedToken)({
                authorization: socket.handshake.auth.authorization || "",
                tokenType: token_secuirt_1.TokenEnum.access
            });
            const userTabs = connectionSocket.get(user._id.toString()) || [];
            userTabs.push(socket.id);
            connectionSocket.set(user._id.toString(), userTabs);
            socket.credentialsToken = { user, decoded };
            new err_respons_1.BadReqExpcation("Fail Authentication Middliware");
            next();
        }
        catch (error) {
            next(error);
        }
    });
    const chatGatWay = new chat_gatway_1.ChatGatWay();
    io.on("connection", (socket) => {
        console.log(socket.credentialsToken?.user._id?.toString());
        chatGatWay.register(socket);
        socket.on("Holle", (data, callBack) => {
            console.log({ data });
            callBack("Done stlamet Data to Beck end انا ستلمت الداتا");
        });
        socket.on("diconnect", () => {
            const userId = socket.credentialsToken?.user.id.tostring();
            let remainingTabs = connectionSocket.get(userId)?.filter((Tab) => {
                return Tab !== socket.id;
            });
            if (remainingTabs?.length) {
                connectionSocket.set(userId, remainingTabs);
            }
            else {
                connectionSocket.delete(userId);
            }
            console.log(`after Delete ${connectionSocket}`);
        });
    });
    io.of("/admin").on("connection", (socket) => {
        console.log("Admin Channal::", socket.id);
        socket.on("disconnect", () => {
            console.log(`logout From::${socket.id}`);
        });
    });
};
exports.intialiaze = intialiaze;
