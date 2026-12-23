async function hello() {
    console.log("Hello")
}

function api() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("weather data")
            resolve(200)
        }, 2000)
    })
}
async function getWeatherData() {
    await api()
    await api()
}


//* Async-Await
function getData(dataId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("data", dataId)
            resolve("success")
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