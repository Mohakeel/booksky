var popupoverlay = document.querySelector(".popup-overlay")
var popupbox = document.querySelector(".popup-box")
var addpopupbutton =document.getElementById("add-popup-button")

addpopupbutton.addEventListener("click",function() {
    popupoverlay.style.display="block"
    popupbox.style.display="block"
})

var cancelpopup = document.getElementById("cancel-popup")
cancelpopup.addEventListener("click",function(event){
    event.preventDefault()
    popupoverlay.style.display="none"
    popupbox.style.display="none"
})

//select container,add-book,Book-Title-Input,Book-author-Input,Book-description-input

var container= document.querySelector(".container")
var addbook = document.getElementById("add-book")
var BookTitleInput =document.getElementById("Book-Title-Input")
var BookauthorInput = document.getElementById("Book-author-Input")
var Bookdescriptioninput = document.getElementById("Book-description-input")

addbook.addEventListener("click",function(event){
    event.preventDefault()

    var div=document.createElement("div")
    div.setAttribute("class","book-container")
    div.innerHTML=`<h2>${BookTitleInput.value}</h2>
            <h3>${BookauthorInput.value}</h3>
            <p>${Bookdescriptioninput.value}</p>
            <button onclick="deletebook(event)">Delete</button>`
    container.append(div)
    popupoverlay.style.display="none"
    popupbox.style.display="none"
})

function deletebook(event)
{
    event.target.parentElement.remove()
}