function nice(name) {
    console.log("Hey! " + name + " You are a good student")
    console.log("Hey! " + name + " You are a smart boy")
    console.log("Hey! " + name + " Your t-shirt is good")
    console.log("Hey! " + name + " Your course is too good")
}
nice("Adarsh")
nice("Amit")


function sum(a, b) {
    console.log(a, b)
    console.log(a + b)
    return a + b
}
result1 = sum(2, 9)
result2 = sum(5, 4)
console.log("The sum of these numbers is: " + result1)
console.log("The sum of these numbers is: " + result2)


function sum1(x, y, z = 3) {
    console.log(x, y, z)
    return x + y + z
}
result3 = sum1(6, 8)
result4 = sum1(1, 9, 90)
console.log("The sum of these numbers is: " + result3)
console.log("The sum of these numbers is: " + result4)


//Arrow Function :-
const func1 = (x) => {
    console.log("I am an arrow function " + x)
}
func1(24)
func1(45)
func1(75)


const sum2 = (a, b) => {
    let c = a + b
    return c
}
let y = sum2(9)
console.log(y)


const mul = (a, b) => {
    let c = a * b
    console.log(c)
}
mul(3, 4)


function countVowel(str) {
    let count = 0;
    for (const char of str.toLowerCase()) {
        if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
            count++;
        }
    }
    return count;
}
const input = (prompt("Enter a string: "));
alert(`Number of vowels: ${countVowel(input)}`);


const countVow = (str) => {
    let count = 0;
    for (const char of str.toLowerCase()) {
        if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
            count++;
        }
    }
    return count;
}
const inp = (prompt("Enter a string: "));
alert(`Number of vowels: ${countVow(inp)}`);
