const age = 15;

/* control structure */
if (age >= 18) {
  console.log('Sarah can start driving license 🚗');
} else {
  const yearLeft = 18 - age; //getting the additional years
  console.log(`Sarah is too young. Wait another ${yearLeft} years`);
}

/* 02 example using variable */
const birthYear = 1998;

let century;
if (birthYear <= 2000) {
  century = 20
} else {
  century = 21
}
console.log(century);
