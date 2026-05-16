console.log("section 7");

//for loops in array

const examScores = [98, 77, 84, 91, 57, 66];

for (let i = 0; i < examScores.length; i++) {
  console.log(examScores[i]);
}

//for of loops -> nice and easy ways if iterating over arrays
for (score of examScores) {
  console.log(`ini score ${score}`);
}

//for of with objects
const movieReviews = {
  item1: 1,
  item2: 2,
  item3: 3,
};

console.log("coba print Object keys");
for (let mov of Object.keys(movieReviews)) {
  console.log(movieReviews[mov]);
}

//using for in in objects and arrays

for (let sc in examScores) {
  console.log(sc); //output is the index of arrays
}

for (let mr in movieReviews) {
  console.log(mr); //output is the key of objects
}
