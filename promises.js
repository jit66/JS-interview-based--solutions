const cart = ["shoes","watch","mobile"];

// createOrder(cart, function(orderId){
//     proceedtoPayment(orderId)
// });




// const promise = createOrder(orderId);

// promise.then(function(orderId){
//     proceedtoPayment(orderId)
// });




// const GIT_API = "https://api.github.com/users/jit66"

// const user = fetch(GIT_API)
// console.log(user)

// user.then(function(data){
//     console.log(data)
// })




// createOrder(cart, function (orderId) {
//   proceedtoPayment(orderId, function (paymentInfo) {
//     orderSummary(paymentInfo, function () {
//       updateWalletBal();
//     });
//   });
// });


// const promise = createOrder(cart)

// promise.then(function(orderId){
//     proceedtoPayment(orderId)
// })
// .then(function (paymentInfo){
//     orderSummary(paymentInfo)
// })
// .then(function (paymentInfo){
//     orderSummary(paymentInfo)
// })



// createOrder(cart)
//     .then(orderId => proceedtoPayment(orderId))
//     .then(paymentInfo => orderSummary(paymentInfo))
//     .then(paymentInfo => updateWalletBal(paymentInfo))






// create a promise

const promise = createOrder(cart) //orderId
// console.log(promise)

promise.then(function(orderId){
    // console.log(orderId)
    return proceedtoPayment(orderId)
})
.then(function(paymentInfo){
    // console.log(orderId)
    return orderSummary(paymentInfo)
})
.then(function(balance){
    // console.log(orderId)
    return showWallet(balance)
})
.then(function(baldata){
    console.log(baldata)
    
})
.catch(function(err){
    console.log(err.message)
})


function createOrder(cart){
    const pr = new Promise(function(resolve,reject){

        if(!valCard(cart)){
            const err = new Error("not a valid cart")
            reject(err)
        }
        const orderId = "12345"

        if(orderId){
            setTimeout(function(){
                resolve(orderId)
            },5000)
        }
    })

    return pr;
} 

function proceedtoPayment(orderId){
    return new Promise(function(resolve,reject){
        resolve("payment successsful")
    })
}

function orderSummary(paymentInfo){
    return new Promise(function(resolve,reject){
        resolve("orders list")
    })
}

function showWallet(balance){
    return new Promise(function(resolve,reject){
        resolve("balance displayed")
    })
}

function valCard(cart){
    return true
}


