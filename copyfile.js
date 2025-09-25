const fs = require ('fs');

let streamin = fs.createReadStream('log.txt','utf8');
let streamout = fs.createWriteStream('bkup.txt','utf8');

streamin.pipe(streamout);

streamin.on('data',function(data){
    console.log('transferred: %d' , data.length);
});

streamin.on('end',function(){
    console.log('finished');
});

streamin.on('error', function(){
    console.log('error copying');
});