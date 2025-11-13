//express con texto plano
const express = require("express");

const app = express();

app.get("/",(req,res)=>{
    res.send("Express con texto plano");
});

const port = 3009;

app.listen(port, ()=>{
    console.log(`Servidor desde: http:localhost:${port}`);
});