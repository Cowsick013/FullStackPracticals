var http = require('http');
var fs = require('fs');

var serv = http.createServer(func);
serv.listen(8080);
console.log('server is running');

var stream;

function func(req,res)
{
    var path = 'nature.mp4';
    const stat = fs.statSync(path);
    const fileSize = stat.size;
    const head = {'Content-length': fileSize,
        'Content-Type':'video/mp4'
    }
    res.writeHead(200,head);
    stream = fs.createReadStream(path);
    stream.pipe(res);
}