console.log("Hey this is tutorial 2 of js")

let a = 5;
// var a = 5;
// a = a + 1                          //allowed
let b = 5;
let c = "Harry"

console.log(a + b + 2)
console.log(typeof a, typeof b, typeof c)

{
    //"let" only defined in block
    let a = 66;
    // var a = 66;
    console.log(a)
}

console.log(a)

const a1 = 7
// a1 = a1 + 1;                       //Not allowed because a1 is constant  
console.log(a1)



let x = "CWH";
let y = 22;
let z = 3.55;
const p = true;
let q = undefined;
let r = null;
console.log(x,y,z,p,q,r);
console.log(typeof x,typeof y,typeof z,typeof p,typeof q,typeof r) ;



let o={
    name:"Aman",
    "code":5600,
    is_right:true
}
console.log(o)
o.salary="47lacs";
console.log(o)


name = console.log("Aman")


const profile={
    name : "Aman",
    isFollow:true,
    post:765,
    followers:9887,
    following:5,
}
console.log(profile)


let num = prompt("Enter a number: ");
if (num % 5 === 0){
    console.log(num,"is multiple of 5")
}
else{
     console.log(num,"is not multiple of 5")
}

let score = prompt("Enter your score: ");
let grade;
if (score >= 90 && score <= 100){
    grade = "A";
}
else if(score >= 70 && score < 90){
    grade = "B";
}
else if(score >= 60 && score < 70){
    grade = "C";
}
else{
    grade = "D";
}
console.log("Grade = ",grade);


