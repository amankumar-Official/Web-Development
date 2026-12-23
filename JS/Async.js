//* Synchronous
console.log("A1")
console.log("A2")
console.log("A3")
console.log("A4")

//callback
function sum (a, b){
    console.log(a + b)
}
function calculator(a,b,sumCallback){
    sumCallback(a,b)
}
calculator(1,2,sum)

 
//* Asynchronous
console.log("1")
console.log("2")
setTimeout(() => {
    console.log("Hello")
}, 2000)
console.log("3")
console.log("4")

// callback
const hello = () => {
    console.log("Hello callback")
}
setTimeout(hello,4000)

