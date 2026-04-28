"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatGatWay = void 0;
const chat_event_1 = require("./chat.event");
class ChatGatWay {
    _chatEvent = new chat_event_1.ChatEvent();
    constructor() { }
    register = (Socket) => {
        this._chatEvent.sayHi(Socket);
    };
}
exports.ChatGatWay = ChatGatWay;
