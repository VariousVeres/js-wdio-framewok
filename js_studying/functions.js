
//Function declaration

func1(2,4); //Hoisting is working
function func1(p1, p2) {
  console.log(p1+p2)
}

//Function expression
/**func1(2,4); //Hoisting is not working**/

let f2 = function func2(p1, p2) {
  console.log(p1+p2)
}
f2(2,4);

//Anonimous function
let f3 = function (p1, p2) {
  console.log(p1+p2)
}
f3(2,4);

//Arrow function
f4 =(p1,p2) => {console.log(p1+p2)};
f4(2,4);

//Object method
const person1 = {
  name: "Michael",
  getName: function() {
    return this.name;
  }
}

console.log(person1.getName());

//Object arrow method - doesn't have this
const person2 = {
  name: "Michael",
  getName: ()=> {return this.name}
}

console.log(person2.getName());




