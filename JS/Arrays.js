let arr = [1, 9, 5, 4, 6]
console.log(arr)
console.log(arr, typeof arr)
console.log(arr.length)

arr[0] = 33                 //Value changing  
console.log(arr[0])
console.log(arr[1])
console.log(arr[2])

console.log(arr.toString())
console.log(arr.join(" and "))

console.log(arr.pop())
arr.push(100)
arr.push("Aman")
console.log(arr)

console.log(arr.shift())
console.log(arr)
arr.unshift("Aman")
console.log(arr)


console.log(delete arr[3])
console.log(arr)

let a1 = [1, 2, 3]
let a2 = [4, 5, 6]
let a3 = [7, 8, 9]
console.log(a1.concat(a2, a3))

let b = [3, 7, 1, 6, 9, 2, 4, 5]
// console.log(b.sort())

b.splice(1, 3)
console.log(b)
// console.log(b.splice(1,3))
let c = [3, 7, 1, 6, 9, 2, 4, 5]
c.splice(1, 3, 111, 222)
console.log(c)

let d=[2,4,6,8,10,11,12]
d.slice()
console.log(d)
console.log(d.slice(2))
console.log(d.slice(2,4))
console.log(d.slice(-2))
