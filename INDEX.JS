var sidenav=document.querySelector(".side-navbar")
function shownavbar(){
    sidenav.style.left="0%"
}
function closenavbar(){
sidenav.style.left="-60%"
}
function goToCollection() {
    window.location.href = "collection.html"; // Change if you want another page
}
