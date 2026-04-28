"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatService = void 0;
class ChatService {
    constructor() { }
    getChat = async (req, res) => {
        return res.status(200).json({ message: "Done" });
    };
    sayHi = ({ message, socket, callBack }) => {
        try {
            console.log(message);
            callBack ? callBack("Recivd your Message") : undefined;
        }
        catch (error) {
            socket.emit("costem_error", error);
        }
    };
}
exports.ChatService = ChatService;
exports.default = new ChatService();
