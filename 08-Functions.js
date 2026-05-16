//create function of roll dice

function rollDice() {
  let diceNumber = Math.floor(Math.random() * 6) + 1;
  console.log(diceNumber);
  return diceNumber;
}

//function with multiple arguments
function sumNumber(num1, num2) {
  return num1 + num2;
}

let x = sumNumber(3, 4); //3 and 4 is a parameter
console.log(x);

//return is when we want to set the values to the variable or the results of function
//return statement ENDS function execution AND specifies the value to be returned by that function.

function square(x) {
  return x * x;
  console.log("hello"); // will not executed
}

function isPurple(color) {
  return color.toLowerCase() === "purple" ? true : false;
}

//practice 1
function isValidPassword(password, username) {
  let lenPassword = password.length >= 8;
  let containSpace = !password.split("").includes(" ");
  let containUsername = !password.includes(username);

  return lenPassword && containSpace && containUsername;
}

//practice 2

function avg(arr) {
  return arr.reduce((acc, curr) => acc + curr, 0) / arr.length;
}

//practice 3
// let stringsto = "abc";
// let objStr = {};
// for (let i = 0; i < stringsto.length; i++) {
//   objStr[stringsto[i]] = (objStr[stringsto[i]] || 0) + 1;
// }
// console.log(objStr);
// let val = 0;
// for (let ob in objStr) {
//   val++;
//   console.log(ob);
// }
// console.log(val);

function isPangram(str) {
  let strToCalc = str.toLowerCase();
  let objStr = {};
  for (let i = 0; i < strToCalc.length; i++) {
    if (strToCalc[i] === " ") {
      continue;
    } else {
      objStr[strToCalc[i]] = (objStr[strToCalc[i]] || 0) + 1;
    }
  }
  return Object.keys(objStr).length === 26;
}

//practice 4 get a playing
function getCard() {
  let cardValue = [
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "J",
    "Q",
    "K",
    "A",
  ];
  let suitValue = ["clubs", "spade", "hearts", "diamonds"];
  return {
    value: cardValue[Math.floor(Math.random() * 13)],
    suit: suitValue[Math.floor(Math.random() * 4)],
  };
}
