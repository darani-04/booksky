var popoverlay=document.querySelector(".popoverlay")
var popbox=document.querySelector(".popbox")
var addbutton=document.getElementById("addpop")
addbutton.addEventListener("click",function(){
    popoverlay.style.display="block"
    popbox.style.display="block"
});
var cancelpopup=document.getElementById("canbook")
cancelpopup.addEventListener("click",function(event){
    event.preventDefault()
    popoverlay.style.display="none"
    popbox.style.display="none"

});
var container=document.querySelector(".container")
var addbook=document.getElementById("addbook")
var booktitinput=document.getElementById("booktit")
var bookautinput=document.getElementById("bookaut")
var bookdesinput=document.getElementById("bookdes")

addbook.addEventListener("click",function(event){
    event.preventDefault()
    var div=document.createElement("div")
    div.setAttribute("class","book-con")
    div.innerHTML = `
    <h1>${booktitinput.value}</h1>
    <h3>${bookautinput.value}</h3>
    <p>${bookdesinput.value}</p>
    <button>Delete</button>
`;

    container.append(div)
    popoverlay.style.display="none";
    popbox.style.display="none";

    
});

function deletebook(event)
{
    event.target.parentElement.remove();
}
