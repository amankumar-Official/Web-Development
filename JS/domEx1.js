// Q.1
let element = document.querySelector("h2")
console.dir(element.innerText)

element.innerText = element.innerText + " from Apna College students"

// Q.2
let divs = document.querySelectorAll(".box")
console.log(divs[0])

// divs[0].innerText = "New uniqe value is 1"
// divs[1].innerText = "New uniqe value is 2"
// divs[2].innerText = "New uniqe value is 3"

// OR
let idx = 0
for (div of divs) {
    // console.log(div)

    div.innerText = `new uniqe value ${idx}`
    idx++
    // console.log(div.innerText)
}
 