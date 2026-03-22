
let myPromise = new Promise(function(resolve, reject) {
  ok = true;
  if (ok) {
    resolve("OK");
  } else {
    reject("Error");
  }
});


async function checkStatus() {
  try {
    let result = await myPromise; // чекаємо успішний результат
    console.log(result);
  } catch (error) {
    console.log("Помилка:", error); // ловимо reject
  } finally {
    console.log("🏁 Роботу завершено");
  }
}

checkStatus();



