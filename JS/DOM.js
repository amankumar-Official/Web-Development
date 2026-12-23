document.title = "Harry"
console.log(document.title)

console.log(document.body)

document.body.style.backgroundColor = "pink"

let heading1 = document.getElementById("myId");
console.dir(heading1);
console.log(heading1);

let headings = document.getElementsByClassName("myClass")
console.dir(headings)
console.log(headings)

let paragraphs = document.getElementsByTagName("p")
console.dir(paragraphs)
console.log(paragraphs)


let firstEle = document.querySelector("#myId")               //first element
console.dir(firstEle)  

let allEle = document.querySelectorAll("#myId")              //all elements
console.dir(allEle)

let allEle1 = document.querySelectorAll(".myClass")          //all elements
console.dir(allEle1)

let allEle2 = document.querySelectorAll("p")                 //all elements
console.dir(allEle2)

let div = document.querySelector("div")
console.dir(div)

