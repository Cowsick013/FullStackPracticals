const fs = require('fs');
const express = require('express');
const app = express();


app.post('/login',function(req,res){
console.log(req.body.name);
res.end(req.body.name);
})

app.listen(8080,() =>{
    console.log("server is running at port 8080");
})