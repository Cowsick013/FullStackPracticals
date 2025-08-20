const EventEmitter = require('events');
const myEmitter = new EventEmitter();
myEmitter.on('start',(data) =>{
    console.log('Listener 1 triggered for "start":' , data);
    myEmitter.emit('process', `Processed:${data}`);
});
myEmitter.on('start',(data) => {
    console.log('Listener 2 triggered for "start": Logging audit:',data)
});
myEmitter.on('process',(info)=>{
    console.log('Processing complete:',info);
    myEmitter.emit('end','All tasks done!');
});
myEmitter.on('end',(msg)=> {
    console.log('End event recieved:',msg);
});
myEmitter.emit('start','Data recieved from user input');