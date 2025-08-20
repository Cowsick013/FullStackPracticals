const { log } = require('./log');

var http = require('http');

var server = http.createServer(function(req,res){

const LogsInfo = () => {
    return log.info("Starting Node Js......");
};

const LogsWarning = () => {
    return log.warning("Warning : ! Battery Low !");
};

const LogsError = () => {
    return log.error("Error : Server crashed!");
};

const LogsText1 = LogsInfo();
const LogsText2 = LogsWarning();
const LogsText3 = LogsError();

res.writeHead(200, {"Content-Type": "text/html "});
res.write(`<html><body><h3>${LogsText1}</h3></body></html>`);
res.write(`<html><body><h3>${LogsText2}</h3></body></html>`);
res.write(`<html><body><h3>${LogsText3}</h3></body></html>`);
res.end();
});
server.listen(5000);
console.log("server is running on port: 5000");
console.log("Go to http://localhost:5000");
