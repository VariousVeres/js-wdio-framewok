const promise  = new Promise((resolve, reject)=> {setTimeout(()=>resolve(), 3000)} )

async function run() {
    console.log("2");

    await promise;

    console.log("3");
}

console.log("1");
run();
console.log("4");





// async function getData() {
//   try {
//     const response = await fetch('https://example.com');
//     const data = await response.json(); // чекаємо перетворення в JSON
//     console.log(data);
//   } catch (error) {
//     console.log("Помилка:", error);
//   }
// }

// getData();