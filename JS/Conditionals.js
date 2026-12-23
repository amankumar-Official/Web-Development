console.log("Hello I am conditional tutorial")

let age = 3;
let grace = 2;
console.log(age + grace)
console.log(age - grace)
console.log(age * grace)
console.log(age / grace)
console.log(age ** grace)
console.log(age % grace)

// // if (age>18){
// if ((age + grace)>18) {
//     console.log("You can drive")
// }
// else {
//     console.log("You can not drive")
// }


if (age != 18) {
    console.log("You can drive")
}
else if (age == 0) {
    console.log("Are you kidding")
}
else {
    console.log("You can not drive")
}

//Ternary operator :-
a = 5
b = 3
let c = a > b ? (a - b) : (b - a)
console.log(c)