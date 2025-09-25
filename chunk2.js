const fs = require('fs');
const express = require('express');
const app = express();

app.get('/video', function(req, res) {
  const range = req.headers.range;
  const videoPath = __dirname + '/nature.mp4';
  const videoSize = fs.statSync(videoPath).size;

  if (!range) {
    // Send the entire video if no range header
    const headers = {
      "Content-Length": videoSize,
      "Content-Type": "video/mp4",
    };
    res.writeHead(200, headers);
    fs.createReadStream(videoPath).pipe(res);
    return;
  }

  const chunkSize = 1 * 1e6; // 1MB chunk size
  const start = Number(range.replace(/\D/g, ""));
  const end = Math.min(start + chunkSize, videoSize - 1);
  const contentLength = end - start + 1;

  const headers = {
    "Content-Range": `bytes ${start}-${end}/${videoSize}`,
    "Accept-Ranges": "bytes",
    "Content-Length": contentLength,
    "Content-Type": "video/mp4"
  };

  res.writeHead(206, headers);
  const stream = fs.createReadStream(videoPath, { start, end });
  stream.pipe(res);
});


app.listen(3000, () => {
    console.log("server is running at port 3000");
});
