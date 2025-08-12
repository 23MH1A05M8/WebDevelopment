var Cards=[{
    "img-sec": "http://127.0.0.1:5500/nani.jpg",
    "price-sec": "1200/-",
    "brand-sec": "zudio"

},
{
    "img-sec": "http://127.0.0.1:5500/nani.jpg",
    "price-sec": "1200/-",
    "brand-sec": "zudio"

},
{
    "img-sec": "http://127.0.0.1:5500/nani.jpg",
    "price-sec": "1200/-",
    "brand-sec": "zudio"

},
{
    "img-sec": "http://127.0.0.1:5500/nani.jpg",
    "price-sec": "1200/-",
    "brand-sec": "zudio"

}
];
var res=Cards.map((ele)=>{
    return (`<div class="card">
                <div class="img-sec">
                    <img src="${ele["img-sec"]}" />
                </div>
                <div class="info-sec">
                    <div class="price-sec">Price:${ele["price-sec"]}</div>
                    <div class="brand-sec">Brand:${ele["brand-sec"]}</div>
                </div>`)
});
// Cards=Cards.join("");
 var parent=document.getElementsByClassName("card-parent")[0];
 parent.innerHTML=res;
console.log(res);
// res.appendChild(Cards);