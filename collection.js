var productcontainer=document.getElementById("product")
var search=document.getElementById("search")
var productlist=productcontainer.querySelectorAll("div")

search.addEventListener("keyup",function(event){
    var enteredValue=event.target.value.toUpperCase()
    for(count=0;count<productlist.length;count++)
    {
        var productname=productlist[count].querySelector("p").textContent
    
    if(productname.toUpperCase().indexOf(enteredValue)<0)
    {
        productlist[count].style.display="none"
    }
    else{
         productlist[count].style.display="block"
    }
}
})
function goToContactus() {
    window.location.href = "contact.html"; // Change if you want another page
}