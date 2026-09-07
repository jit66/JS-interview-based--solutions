function sayHello(){
    console.log("hello...")
}

function throttle(func,delay){
    let timer = null;

    return function(){

        if(timer == null){

            func();

            timer = setTimeout(()=>{
                timer = null;
            },delay)
    }

    }
}

const throttledFunction = throttle(sayHello,2000)
throttledFunction()
throttledFunction()
