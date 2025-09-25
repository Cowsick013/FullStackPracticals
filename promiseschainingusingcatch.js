var fs = require('fs');
var promises = new Promise(function(resolve,reject){
    fs.readFile('example.txt', 'utf8', function(error,data){
        if(error){
            return reject(error);
        }
        resolve(data);
    });
});

promises.then(function(result){
    console.log(result);
    return `THE END!`;
}).catch(function(error){
    console.error(error.message);
});  