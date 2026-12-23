// //* Nested
// let age = 23
// if (age >= 18) {
//     if (age >= 60) {
//         console.log("Senior")
//     }
//     else {
//         console.log("Middle")
//     }
// } else {
//     console.log("Child")
// }

// for (let i = 0; i < 5; i++) {
//     let str = ""
//     for (j = 0; j < 5; j++) {
//         str = str + j
//     }
//     console.log(str)
// }



// //* Callback Hell problem
// function getData(dataId, getNextData) {
//     setTimeout(() => {
//         console.log("data", dataId)
//         if (getNextData) {
//             getNextData()
//         }
//     }, 2000)
// }
// console.log("getting next data 1...")
// getData(1, () => {
//     console.log("getting next data 2...")
//     getData(2, () => {
//         console.log("getting next data 3...")
//         getData(3, () => {
//             console.log("getting next data 4...")
//             getData(4)
//         })
//     })
// })



// //* Promise Chain
// function getData(dataId) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("data:", dataId)
//             resolve("success")
//             // reject("error")
//             if (getNextData) {
//                 getNextData()
//             }
//         }, 2000)
//     })
// }
// console.log("getting next data 1...")
// getData(1).then((res) => {
//     console.log("getting next data 2...")
//     return getData(2)
// }).then((res) => {
//     console.log("getting next data 3...")
//     return getData(3)
// }).then((res) => {
//     console.log("success")
// })



//* Async-Await
function getData(dataId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("data", dataId)
            resolve("success")
            if (getNextData) {
                getNextData()
            }
        }, 1500)
    })
}
async function getAllData() {
    console.log("getting next data 1...")
    await getData(1)
    console.log("getting next data 2...")
    await getData(2)
    console.log("getting next data 3...")
    await getData(3)
    console.log("getting next data 4...")
    await getData(4)
    console.log("getting next data 5...")
    await getData(5)
    console.log("getting next data 6...")
    await getData(6)
    console.log("getting next data 7...")
    await getData(7)
}