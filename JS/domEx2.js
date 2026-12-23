// * Q.1
let newBtn = document.createElement("button")
newBtn.innerText = "Click me!"

newBtn.style.backgroundColor = "red"
newBtn.style.color = "white"

let el = document.querySelector("body")
el.prepend(newBtn)

console.log(newBtn)   
 

// * Q.2
let para = document.querySelector("p")
// para.getAttribute("class")  
// para.setAttribute("class","newClass")
para.classList.add("newClass")