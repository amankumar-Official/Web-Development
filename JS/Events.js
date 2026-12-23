// * Event JS
let btn1 = document.querySelector("#btn1")
btn1.onclick = () => {
    console.log("Clicked")

    let a = 24
    a++
    console.log(a)
}

let div = document.querySelector("div")
div.onmouseover = () => {
    console.log("Cursor is inside the box")
}

// * Event Object
let btn2 = document.querySelector("#btn2")
btn2.onclick = (e) => {
    console.log(e)
    console.log(e.type)
    console.log(e.target)
    console.log(e.clientX, e.clientY)
}

let div1 = document.querySelector("#box")
div1.onmouseover = (e) => {
    console.log("Pointer is inside the 2nd box")
    console.log(e)
    console.log(e.type)
    console.log(e.target)
    console.log(e.clientX, e.clientY)
}

// * Event Listner
let btn3 = document.querySelector("#btn3")
btn3.addEventListener("click", (e) => {
    console.log("Button was clicked - Hander1")
    // console.log(e)
    // console.log(e.type)
    // console.log(e.target)
    // console.log(e.clientX, e.clientY)
})

btn3.addEventListener("click", (e) => {
    console.log("Button was clicked - Handler2")
    // console.log(e)
    // console.log(e.type)
    // console.log(e.target)
    // console.log(e.clientX, e.clientY)
})

const handler3 = (e) => {
    console.log("Button was clicked - Handler3")
    // console.log(e)
    // console.log(e.type)
    // console.log(e.target)
    // console.log(e.clientX, e.clientY)
}
btn3.addEventListener("click", handler3)

btn3.addEventListener("click", (e) => {
    console.log("Button was clicked - Handler4")
    // console.log(e)
    // console.log(e.type)
    // console.log(e.target)
    // console.log(e.clientX, e.clientY)
})

btn3.removeEventListener("click", handler3)  