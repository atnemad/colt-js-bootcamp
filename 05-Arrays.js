alert("Hello World");

//create new array 1
let color = ["a", "b", "c", "d", "e"];

//create new array 2
let color2 = new Array("a", "b", "c", "d", "e");
console.log(color);

console.log(color2);

//modifying array values
color[3] = "z";
console.log(color);
color[color.length] = "x";
console.log(color);

//console.log(color);
//push -> add to end of the array. big(o) = 1
color.push("p");
console.log(color);
//pop -> remove the last item of the array big(o) = 1
color.pop();
console.log(color);
//shift -> remove the first item of the array big(o) = n
color.shift();
console.log(color);
//unshift -> add item to the first position of the array big(o) = n
color.unshift("m");
console.log(color);

//concat -> merging two array
console.log(`ini concat`);
console.log(color.concat(color2));

//includes -> to check is there any searched element on the array, returning True or False
let ingredients = ["fish bone", "shrimp"];
console.log(ingredients.includes("fish bone"));

//indexOf -> finding the first index of the elements of array
//example: color.indexOf('a') , if exists return the index number, if not return -1
// color.indexOf('a',starts of index) -> color.indexOf('a',2) -> will return -1 since a in index 0

//reverse -> to reverse the order in an array, MUTATING array
let letters = ["a", "b", "c", "d"];
letters.reverse();
console.log(letters);
console.log(letters);

//join -> to join array usually become strings
console.log(letters.join("#"));

//slice -> return a copy of portion of array with begin and end index that stated in a function

let animals = ["bee", "dog", "chicken", "ant", "fuck"];
let animals_slice = animals.slice(2); //slice from index 2 to end of an array
console.log(animals_slice);
let animals_slice_2 = animals.slice(2, 4); //slice from index 2 to index 3 (4-1)
console.log(animals_slice_2);

let animals_slice_3 = animals.slice(-3); //slice from index 2 to index 3 (4-1)
console.log(animals_slice_3);

//splice -> used for modyfing (removing or adding) new elements in existing arrays, WILL RETURN DELETED ITEMS

let animals_splice = animals.splice(1, 1, "new_splices"); //dog will be remove from animals and new_splices will be at index 1
console.log(animals_splice);
console.log(animals);

//sorting -> in javascript sorting is by string
let numbers = [1, 2, 3, 6, 7, 8, 9, 10, 4, 5];
console.log(numbers.sort((a, b) => b - a));

//array is reference type. so adding/removing elements is not prohibited unless do another assignment to variables.
//in reference type, variables store the address / reference to the location of memory

//nested arrays
const animalsPairs = [
  ["a", "b"],
  ["c", "d"],
  ["e", "f"],
];

console.log(animalsPairs[0]);
