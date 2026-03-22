async function getData() {
  try {
    const response = await fetch('https://example.com');
    const data = await response.json(); // чекаємо перетворення в JSON
    console.log(data);
  } catch (error) {
    console.log("Помилка:", error);
  }
}

getData();