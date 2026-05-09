alert("Section 6 - Objects");

//Objects is set of properties with key value-pair. Rather than array using index, objects use custom keys to access the value.
//Properties is key + value pairs

const obj1 = {
  item1: "a",
  item2: [1, 2, 3, 4],
  item3: false,
  item4: 5,
  5: 6,
  7: 8,
};

console.log(obj1[5]);

//objects can store any kind of data type, even you can store arrays and object itself

const obj2 = {
  item1: [1, 2, 3, 4],
  item2: {
    item2a: "x",
    item2b: 1,
    item2c: [1, 2, 3],
    item2d: false,
    item2e: {
      item2ea: true,
      item2eb: false,
    },
  },
};

console.log(obj2);
console.log(obj2.item2.item2e.item2ea);

//checking object / arrays with equality signs will not giving you true results.
/*
  let a = [];
  let b = [];

  a === b // false

  let a = [];
  let b = a;
  a === b // true -> refer to same reference / address

*/
