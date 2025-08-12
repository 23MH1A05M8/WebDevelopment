const res=new Promise(function(resolved,rejected){
    var x=16;
    if(x>=18)
    {
        resolved("Eligible");
    }
    else{
        resolved("NOT Eligible");
    }

});
res.then(function(result){
    console.log(result);

});
res.catch(function(err){
        console.log(err);
})