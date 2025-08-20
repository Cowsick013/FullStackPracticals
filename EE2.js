const EventEmitter= require('events');

const eventEmitterObj = new EventEmitter();

eventEmitterObj.on('start',() => {
    console.log('started');
});
eventEmitterObj.emit('start');