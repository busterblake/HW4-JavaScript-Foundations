// part one 
var thisIsANewVariable = 10;
if (thisIsANewVariable == 10) {
  // code block
}

//part 2
let greetMsg = `Hello, world!`; 
let itemPrice = 19.99;                  
let isLogged = true;            

//part 3
let currentScore = 95; // this is the current score













//------------------------presentation part------------------------------------------------

//part 4
console.log('100' == 100);  //lose returns true
console.log('100' === 100); //strick returns false

//part 5

let isWeekend = false;
let schedule;
// the ? means if its true use the first value, if false use the second value
// the : meas else, splits the values
schedule = isWeekend ? "Day off" : "Work day";
console.log(schedule); 

//part 6

let userAge = 16;

if (userAge >= 18) {

  console.log("Access Granted");

} else {

  console.log("Access Denied");
}

//------------------------presentation part------------------------------------------------














//part 7

let hasPermission = true;
let itemCount = 3;

if (hasPermission && itemCount < 5) {

  console.log("Ready to process");

}

//part 8

for (let i = 1; i <= 5; i++) {

  console.log(i);

}


//part 9

for (let i = 0; i <= 9; i++) {

  if (i === 7) {
    break;

  }
  console.log(i);

}


//part 10

let counter = 10;

do {
  console.log("Running once");

} while (counter < 10); 