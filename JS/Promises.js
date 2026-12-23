// let promise = new Promise((resolve, reject) => {
//     console.log("I am a promise")
//     //   resolve("succes")
//     reject("some error occurs")
// })


// let promise = getData("Data fonud after 10 sec")
// function getData(dataId, getNextData) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             // console.log("data:", dataId)
//             // resolve("success")
//             reject("error")
//             if (getNextData) {
//                 getNextData()
//             }
//         }, 10000)
//     })
// }


// const getPromise = () => {
//     return new Promise((resolve, reject) => {
//         console.log("I am a promise")
//         resolve("promise fulfilled")
//         // reject("network error")
//     })
// }
// let promise = getPromise()
// promise.then((res) => {
//     console.log("success", res)
// })
// promise.catch((err) => {
//     console.log("rejected",err)
// })


//* Promise Chain 
function asyncFunc1() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("data1")
            resolve("success")
        }, 4000)
    })
}
function asyncFunc2() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("data2")
            resolve("success")
        }, 4000)
    })
}
console.log("fetching data1....")
asyncFunc1().then(() => {
    console.log("fetching data2....")
    asyncFunc2().then(() => {
    })
})

 