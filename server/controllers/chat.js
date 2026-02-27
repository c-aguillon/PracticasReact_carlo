import { response } from "express";
import { Chat, ChatMessage } from "../models/index.js";

async function create(req, res) {
  const { participant_id_one, participant_id_two } = req.body;
  try {
    const foundOne = await Chat.findOne({
      participant_one: participant_id_one,
      participant_two: participant_id_two,
    });

    if (foundOne) {
      return res.status(200).send({ message: "Chat already exists" });
    }
    const foundTwo = await Chat.findOne({
      participant_one: participant_id_two,
      participant_two: participant_id_one,
    });
    if (foundTwo) {
      return res.status(200).send({ message: "Chat already exists" });
    }

    const newChat = new Chat({
      participant_one: participant_id_one,
      participant_two: participant_id_two,
    });
    const chatStorage = await newChat.save();
    res.status(200).send({ chat: chatStorage });
  } catch (err) {
    console.log("Error creating chat", error);
    res.status(500).send({ message: "Error creating chat" });
  }
}

async function getAll(req, res) {
    try{
        const { user_id } = req.user;
        const chats = await Chat.find({ 
            $or: [ { participant_one: user_id }, { participant_two: user_id } ] 
        })
        .populate("participant_one")
        .populate("participant_two")
        const arrayChats = [];
        for await (const chat of arrayChats){
          const response = await ChatMessage.findOne({chat:chat_id}).sort({createdAt:-1,
          });
          arrayChats.push({
            ...chat._doc,
            last_message_date: response?.create || null,
          });
        }
        res.status(200).send(chats);
    }catch (error) {
        console.error("Error al obtener los chats:", error);
        res.status(500).send({ message: "Error del servidor" });
    }
}

async function deleteChat(req, res) {
    const chat_id = req.params.id;

    Chat.findByIdAndDelete(chat_id)
    .then(deleted => {
        if(!deleted){
            return res.status(404).send({message: "Chat no encontrado"});
        }
        return res.status(200).send({message: "Chat eliminado"});
    })
    .catch(err => {
        console.error("Error al eliminar el chat:", err);
        return res.status(500).send({message: "Error del servidor"});
  });
}

async function getChat(req,res) {
  const chat_id=req.params.id;
  try{
    const chatStorage = await Chat.findById(chat_id)
    .populate("participant_one")
    .populate("participant_two")
    if(!chatStorage){
      return res.status(400).send({msg:"chat no encontrado"});
    }res.status(200).send(chatStorage)
  }catch(error){
    console.log(error)
    res.status(500).send({msg:"Error al obtener el chat"});
  }
}

export const ChatController = {
  create,
  deleteChat,
  getAll,
  getChat
};
