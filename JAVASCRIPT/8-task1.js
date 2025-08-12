function table(){
    let r=document.getElementsByTagName('input')[0].value;
    var c=document.getElementsByTagName('input')[1].value
    let table=document.createElement('table')
    table.setAttribute("border","1");
   table.setAttribute("border-collapse")
    var bodyAdd= document.getElementsByTagName('body')[0] ;
    bodyAdd.appendChild(table);
    var tableAdd=document.getElementsByTagName('table')[0];
    for(let i=0;i<r;i++)
    {
        var row=document.createElement('tr');
        tableAdd.appendChild(row);
        // let rowAdd=document.getElementsByTagName('row')[0];
        for(let j=0;j<c;j++)
        {
           let col=document.createElement('td');
           col.innerText='table';
           row.appendChild(col);
        }
    }
    // document.getElementsByTagName("table")[0].style="border-collapse:collapse";
}