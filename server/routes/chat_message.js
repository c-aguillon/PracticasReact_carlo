import express from  "express";
import multiparty from "connect-multiparty";
import { ChatMessageController } from "../controllers/index.js";
import { mdAuth } from "../middlewares/index.js";

const mdUpload = multiparty({uploadDir:"./uploads/images"});
const api=express.Router()

api.post("/chat/message",[mdAuth.asureAuth],ChatMessageController.send);
api.post("/chat/message/image",[mdAuth.asureAuth,mdUpload],ChatMessageController.sendImage);
api.get("/chat/messages/:chat_id", [mdAuth.asureAuth], ChatMessageController.getAll);
api.get("/chat/messages/total/:chat_id", [mdAuth.asureAuth], ChatMessageController.getTotalMessages);
api.get("/chat/message/last/:chat_id",[mdAuth.asureAuth],ChatMessageController.getLastMessage);
export const ChatMessageRoutes=api;