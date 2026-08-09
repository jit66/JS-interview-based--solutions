// function outer(){

//     function inner(){

//         var b = 10;          // lexical scope
//     }
//     console.log(b)
//     inner()
// }
// outer()


// abc();
// var a = 10;

// function abc(){
//     console.log(a).       // hoisting
//     console.log("abcd")
// }


// console.log(x());

// var x = 20;
                                //hoisting
// function x(){
//     console.log("hello")
// }
// console.log(x)




// function outer(){
//     let count = 0;

//     return function inner(){
//         count++;
//         console.log(count)
//     }

// }

// const counter = outer();
// counter();
// counter();
// counter();



// function createGreeting(greeting){

//     return function(name){
//         console.log(`${greeting}, ${name}`)
//     }
// }

// const greet = createGreeting("hello")
// greet("jeet")



