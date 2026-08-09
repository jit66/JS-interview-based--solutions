//  async function getData(){
//     return "done"
//     // console.log("cedc")
// }

// const data = getData()
// console.log(data)

// data.then(res => console.log(res))






// const pr = new Promise((resolve,reject)=>{
//         resolve("task done")
// })

//  async function getData(){
//     return pr
//     // console.log("cedc")
// }

// const data = getData()
// // console.log(data)

// data.then(res => console.log(res))






// const pr = new Promise((resolve,reject)=>{
//         resolve("task done")
// })


// async function handlePromise(){
//     const p =  await pr
//     console.log(p)
// }

// handlePromise();





// const pr = new Promise((resolve,reject)=>{
//     setTimeout(()=>{

//         resolve("task done")
//     },10000)
// })

// const pr2 = new Promise((resolve,reject)=>{
//     setTimeout(()=>{

//         resolve("task done")
//     },5000)
// })

// function getData(){
//     pr.then(res => console.log(res))
//     console.log("completed")
// }

// getData()


// async function getData(){
//     const data = await pr
//     console.log("completed")
//     console.log(data)

//     const data2 = await pr2
//     console.log("completed2")
//     console.log(data2)
// }

// getData()







// real-world 

const GIT_API = "https://api.github.com/users/jit66"

async function handlePromise(){
    try {
          const data = await fetch(GIT_API)
    console.log(data)

    const parse = await data.json()
    console.log(parse)
        
    } catch (error) {
        console.log(error)
    }
  
}

handlePromise()