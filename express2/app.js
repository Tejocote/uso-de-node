//importacion de express
const express = require("express");
const path = require("path");

const app = express();

app.get("/",(req,res)=>{
   //responder con un archivo html
    res.sendFile(path.join(__dirname + "/index.html"));

});

//definir un puerto de salida
const port = 3009;

app.listen(port, ()=>{
    console.log(`Servidor desde: http:localhost:${port}`);
});