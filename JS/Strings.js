let k = `Adarsh`;
console.log(k)
let obj = {
    pen:"Starline",
    price:12,
};
console.log(`The cost of ${obj.pen} pen is ${obj.price} rupees`)

let a = "Abhishek";
console.log(a[1])
console.log(a[9])

console.log(a.length)

let real_name = "Aman"
let friend = "Sachin"
console.log("His name is " + real_name + " and his friend name is " + friend)
console.log(`His name is ${real_name} and his friens name is ${friend}`)

let b = "Adarsh "
console.log(b.toUpperCase())
console.log(b.toLowerCase())

console.log(b.slice(1, 4))

console.log(b.replace("sh", "77"))

console.log(b.concat(a, "Aman"))

console.log(b.trim())


const fullName = prompt("Enter your name: ");
const spChar = "@";
const len = fullName.length;
userName = spChar + fullName + len
console.log(userName)
