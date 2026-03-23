//Синхронний колбек

function end()  {
    console.log("End");
}

function synchr(name, callback)  {
    console.log("My func "+ name);
    callback();
}



synchr("kolya", end);


//Асинхронний колбек
function asynchr() {    
console.log("Begin");
setTimeout(end, 3000);
console.log("After callback");
}

asynchr();
