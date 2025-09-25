const fs = require('fs');
const express = require('express');
const app = express();


app.get('/video',function(req,res){
    const range = req.headers.range;


    const videoPath = __dirname + '/nature.mp4';
    const videoSize = fs.statSync(videoPath).size;
    const chunkSize = 1 *1e6;
    const start = Number(range.replace(/\D/g,""));
    const end = Math.min(start + chunkSize,videoSize - 1);
    const contentLength = end - start + 1;
    
    const headers ={
        "Content-Range": `bytes ${start}-${end}/${videoSize}`,
        "Accept-Ranges": "bytes",
        "Content-Length": contentLength,
        "Content-Type": "video/mp4"
    }

    res.writeHead(206, headers);
    const stream = fs.createReadStream(videoPath,{'start': start,'end':end})
    stream.on('error',(err)=>{
        console.log(err.message);
    })
    stream.pipe(res);

})

app.listen(3000,() =>{
    console.log("server is running at port 3000");
});