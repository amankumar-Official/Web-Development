function getData(dataId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("data", dataId)
            resolve("success")
        }, 1500)
    })
};
(async function () {
    console.log("getting next data 1...")
    await getData(1)
    console.log("getting next data 2...")
    await getData(2)
    console.log("getting next data 3...")
    await getData(3)
    console.log("getting next data 4...")
    await getData(4)
})();