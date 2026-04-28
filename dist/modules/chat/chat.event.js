"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatEvent = void 0;
const chat_service_1 = require("./chat.service");
class ChatEvent {
    _chatService = new chat_service_1.ChatService();
    constructor() { }
    sayHi = (socket) => {
        return socket.on("sayHi", (message, callBack) => {
            this._chatService.sayHi({ message, socket, callBack });
        });
    };
}
exports.ChatEvent = ChatEvent;
