let a = [1, 23, 42, 2, 34, 45, 54]
for (let i = 0; i < a.length; i++) {
    const element = a[i];
    console.log(element)
}

// For of
let arr = [2, 3, 5, 4]
for (const element of arr) {
    console.log(element)
}

//For each
a.forEach((value, index, arr) => {
    console.log(value, index, arr)
});

// For in
let obj = {
    a: 1,
    b: 2,
    c: 3
}
for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
        const element = obj[key];
        console.log(key, element)
    }
}


// Map method
let arr1 = [1, 3, 2, 5, 7, 11]
// let newArr =[]
// for(let i=0;i<arr1.length;i++){
//     const element = arr1[i]
//     newArr.push(element**2)
// }

let newArr = arr1.map((e) => {
    return e ** 2
})
console.log(newArr)


//Filter method
const Arr = [1, 3, 2, 5, 7, 11]
const greaterThan = (e) => {
    if (e > 5) {
        return true
    }
    return false
}
console.log(Arr.filter(greaterThan))


//Reduce method
let arr2 = [1, 3, 4, 5]
const red = (a, b) => {
    // return a+b
    return a * b
}
console.log(arr2.reduce(red))

// // // Question Fctorial
// // let arr=[1,2,3,4,5,6]
// // const red = (f,i)=>{
// //     return f*i;
// // }
// // console.log(arr.reduce(red))

// // let n=6;
// // let f =1;
// // for (let i = 1; i <= n; i++) {
// //     f=f*i;
// // }
// // console.log(f)

let marks = [68, 87, 76, 89, 78, 91]
let sum = 0;
for (let val of marks) {
    sum = sum + val;
}
let avg = sum / marks.length;
console.log("Total marks:", sum);
console.log("Average of marks:", avg)


let items = [500, 453, 450, 900, 300, 600]
for (i = 0; i < items.length; i++) {
    console.log("Value =", items[i])
    offer = items[i] / 10;
    items[i] = items[i] - offer
    console.log("Value after offer =", items[i])
}
console.log(items)


arr = [1, 2, 3, 4]
arr.forEach((val)=> {
    console.log(val ** 2);
});