import mongoose from "mongoose";
import {server} from "./app.js"
import { IP_SERVER,PORT, DB_USER,DB_PASSWORD, DB_HOST } from "./constants.js";
import { io } from "./utils/socketServer.js";

const mongoDbUrl=`mongodb+srv://${DB_USER}:${DB_PASSWORD}@${DB_HOST}/`;
async function conectDb(){
    try{
        await mongoose.connect(mongoDbUrl,{
            useUnifiedTopology:true,
        });
        console.log("conectado a la bd");
        server.listen(PORT, () => {
            console.log("##########");
            console.log("API REST");
            console.log("##########");
            console.log(`http://${IP_SERVER}:${PORT}/api`);

            io.sockets.on("connection", (socket) =>{
                console.log("usuario nuevo conectado");
            
                socket.on("disconnect", () =>{
                    console.log("usuario desconectado");
                });
            
                socket.on("suscribe",(room) =>{
                    socket.join(room);
                });
            
                socket.on("unsuscribe",(room) => {
                    socket.leave(room);
                });
            })
        });
    } catch(error){
        console.error("Error de conexión:",error)
    }
}

conectDb();