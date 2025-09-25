const fs = require('fs');
const express = require('express');
const app = express();


app.get('/intro',function(req,res){
    console.log('intro page requested');
    res.sendFile(__dirname + '/nature.mp4');

})

app.listen(3000,() =>{
    console.log("server is running at port 8080");
})