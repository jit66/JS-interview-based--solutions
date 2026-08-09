// const p1 = Promise.reject("done")
// const p2 = Promise.reject("not done")
// const p3 = Promise.reject("complete")

// Promise.all([p1,p2,p3])
// .then(result => console.log(result))
// .catch(error => console.log(error))

// Promise.allSettled([p1,p2,p3])
// .then(result => console.log(result))
// .catch(error => console.log(error))

// Promise.race([p1,p2,p3])
// .then(result => console.log(result))
// .catch(error => console.log(error))

// Promise.any([p1,p2,p3])
// .then(result => console.log(result))
// .catch(error => console.log(error))




const p1 = new Promise(function(resolve,reject){
    setTimeout(()=>{
        reject("p1 done")
    },5000)
})

const p2 = new Promise(function(resolve,reject){
    setTimeout(()=>{
        reject("p2 done")
    },2000)
})

const p3 = new Promise(function(resolve,reject){
    setTimeout(()=>{
        reject("p3 done")
    },4000)
})

// const result = Promise.all([p1,p2,p3])
// console.log(result)
//     result.then(result => console.log(result))
//     .catch(err => console.log(err))

// const result = Promise.allSettled([p1,p2,p3])
// console.log(result)
//     result.then(result => console.log(result))
//     .catch(err => console.log(err))

// const result = Promise.race([p1,p2,p3])
// console.log(result)
//     result.then(result => console.log(result))
//     .catch(err => console.log(err))

const result = Promise.any([p1,p2,p3])
// console.log(result)
    result.then(result => console.log(result))
    .catch(err => {
        console.log(err)
        console.log(err.errors)
    })
