function oddEvenNumber(num) {
console.log("Even Numbers: ");
  for (let i = 1; i <= num; i++) {
    if (i % 2 === 0) {
   console.log(i);
    } 
}
console.log("Odd Numbers: ");
  for (let i = 1; i <= num; i++) {
    if (i % 2 !== 0) {
   console.log(i);
    } 
}
}

oddEvenNumber(10); 
