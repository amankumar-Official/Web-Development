let a = 1;
for (let i = 0; i < 100; i++) {
    console.log(a + i)
}


//For in loop :-
let obj = {
    name: "Aman",
    role: "Leaner programmer"
};
for (const key in obj) {
    const element = obj[key]
    console.log(key, element)
    console.log(key)
}


let student = {
    name: "Aman",
    age: 21,
    course: "Btech"
};
for (let key in student) {
    console.log("Key=", key, "Value=", student[key]);
}

// For of loop :-
for (const c of "Aman") {
    console.log(c)
}


//While loop :-
// let i = 0;
// while (i < 9) {
//     console.log(i)
//     j++
// }


//Do while loop :-
let j = 0;
do {
    console.log(j)
    j++
} while (j < 6);


console.log("Even numbers-")
for (let i = 0; i <= 100; i++) {
    if (i % 2 == 0) {
        console.log(i);
    }
}

//Number guess game
let gameNum = 20;
let userNum = prompt("Guess the number: ");
console.log(userNum);
while (userNum != gameNum) {
    userNum = prompt("You guess the wrong number, Again guess: ");
}
console.log("Congratulations! You guess the right number");