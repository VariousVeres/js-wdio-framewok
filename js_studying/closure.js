function outer() {
  let count = 0;

  return function inner() {
    count++;
    console.log(count);
  };
}

//Якщо зберігаєш ф-цію то внутрішня буде пам'ятати зміни в свому скоупі і при повторному виклику це видно

let fn = outer();
fn(); // 1
fn(); // 2