import express from "express"; 
import bodyParser from "body-parser";
import cors from "cors";
import morgan from "morgan";
import { authRoutes, userRoutes, ChatRoutes, ChatMessageRoutes, groupRoutes, groupMessageRoutes} from "./routes/index.js";
import http from "http";
import { initSocketServer } from "./utils/socketServer.js";

const app = express();
const server = http.createServer(app);
initSocketServer(server);

//config body-parser
app.use(bodyParser.urlencoded({extended:true}));
app.use(bodyParser.json());

//configuracion carpeta estatica
app.use("/uploads",express.static("uploads"));

//configuracion cabeceras HTTP-cors
app.use(cors());

//configuracion morgan
app.use(morgan("dev"));

//configuracion rutas
app.use("/api",authRoutes);
app.use("/api",userRoutes);
app.use("/api",ChatRoutes);
app.use("/api",ChatMessageRoutes);
app.use("/api",groupRoutes);
app.use("/api",groupMessageRoutes);

export {server};
