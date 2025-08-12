const result=new Promise(function(resolved,rejected){
    var x=10;
    if(x==20)
    {
        resolved();
    }
    else{
        rejected();
    }
});
// console.log(result);
result.then(function(){
    console.log("COMPLETED");
});
result.catch(function(){
    console.log("NOt completed");
});