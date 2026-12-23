console.log(document.title="DOM1")
// * Attributes
let H1 = document.querySelector("h1")
console.log(H1)

let id = H1.getAttribute("id")
console.log(id)

let name = H1.getAttribute("name")
console.log(name)

let para = document.querySelector("p")
console.log(para.getAttribute("class"))  


let para1 = document.querySelector("p")
console.log(para1.setAttribute("class","newClass"))

// // * Style 
// let div = document.querySelector("div")
// // div.style.visibility="hidden"
// div.style.backgroundColor = "green"
// div.style.fontSize="25px"
// div.style.fontStyle="italic"

 
// * Insert elements
let newBtn = document.createElement("button")
newBtn.innerText ="Click here"
console.log(newBtn)

let div = document.querySelector("div")
// div.append(newBtn)                           

// div.prepend(newBtn)

// div.before(newBtn) 

// div.after(newBtn)

let heading = document.querySelector("h1")
heading.prepend(newBtn)

let heading1 = document.createElement("h3")
console.log(heading1.innerText="This is new heading")

document.querySelector("h1").after(heading1)

// * Delete Element
let H4 = document.querySelector("h4")
H4.remove() 
