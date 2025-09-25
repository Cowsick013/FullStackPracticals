process.argv.forEach(function(value,index,args){
    if(index<2) return;

    const num = parseFloat(value);

    if(!args.sum){
        args.sum = 0;
    }

    if(!isNaN(num)){
        args.sum += num;
    }
});

console.log("sum of numbers:" , process.argv.sum);