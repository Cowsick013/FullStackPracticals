function fullname(callback){
    console.log('Divya');
    callback()
}
function detail(){
    console.log("Assistant professor");
}
fullname(detail);