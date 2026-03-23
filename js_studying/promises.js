const promise  = new Promise((resolve, reject)=>
{
    //Отут якась логіка відбувається асинхронна і вкінці маємо по результати викликати resolve чи reject
  let b = true;
  if(b) {    
    setTimeout(()=>resolve("Все гуд"), 4000);    
  }
  else {
    reject("Помилка")
  }

});


promise
    .then(function(value) {console.log(value)} )
    .catch(function(value) {console.log(value)} )
