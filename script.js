new Promise((resolve, reject) => {
    return resolve(10)
})
.then((number) => {
    return number + 15
})
.then((preresult) => {
    return preresult * 2
})
.then((preresult) => {
    return preresult / 5
})
.then((result) => {
    console.log(result - 3)
})