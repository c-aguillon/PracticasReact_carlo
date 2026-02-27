import { jwt } from "../utils/jwt.js";

function asureAuth (req,res,next){
    if (!req.headers.authorization){
        return res.status(403).send({msg: "La petición no tiene cabecera de autenticación"});
    }
    const token = req.headers.authorization.replace("Bearer ", "");
    try{
        const hasExpired = jwt.hasExpiredToken(token);
        if (hasExpired){
            return res.status(400).send({msg: "Token expirado"});
        }
        const payload = jwt.decode(token);
        req.user = payload;
        next();
    }catch(error){
        return res.status(400).send({msg: "Token no valido"})
    }
}

export const mdAuth = {
    asureAuth,
}