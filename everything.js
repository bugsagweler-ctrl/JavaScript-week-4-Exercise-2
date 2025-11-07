function sum(num){
    if (typeof num !== "number" || num % 1 !== 0){
        return "The value passed is not a number";
    }
    let sum = 0;
    for(let i=0; i < arguments.length; i++){
        sum += arguments[i];
    }
    return sum
}

console.log(sum(5));      
console.log(sum("5"));

function factorial(n){
    let result = 1;
    for (let i = 1; i<= n ;i++ ){
        result *=i;
    }
    console.log(result)
}

console.log(factorial(7));

function funkyMath(){
    if (arguments.length === 2){
        let result = arguments[1] - arguments[0];
        console.log(result);
    }
    else if (arguments.length === 3){
        let result = arguments[2] + arguments[1] + arguments [0];
        console.log(result);

    }
    else if (arguments.length === 4){
        let sum1 = arguments[0] + arguments[1];
        let sum2 = arguments[2] + arguments[3];
        let result = sum1 / sum2;
        console.log(result);
    }
}
funkyMath(8, 2, 3, 5);

let numbers =[1, 2 , 33, 45, 6,44]
let oddNumbers =[];
 for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 !== 0) {
    oddNumbers.push(numbers[i]);

    numbers.splice(i, 1);
    i--; 
  }
}

oddNumbers.sort(function(a,b){
    return a - b;
});

console.log("Even numbers array:", numbers);
console.log("Odd numbers array (sorted):", oddNumbers);

let me = {
   firstName:"Buhle",
   lastName: "Gwele",
   age: 20,
   favouriteColor: "Olive",
   dreamCar: "VW Tayron.R line",
};

me.favouriteFood = "Braai meat";
 delete me.age;
 for (const key in me){console.log(key + " : " + me[key])}

