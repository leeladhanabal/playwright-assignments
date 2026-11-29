function oddOrEvenNumber(num) {
    if (num>0) {
    if (num % 2 === 0) {
        console.log("The number is positive and even");
    } else {
        console.log("The number is positive and odd");
    }   
}
else if (num<0) {
    if (num % 2 === 0) {
        console.log("The number is negative and even");     
    }
    else {
        console.log("The number is negative and odd");
    }   
}
else {
    console.log("The number is zero");
}   
}

oddOrEvenNumber(10); // Output: Even
oddOrEvenNumber(7);  // Output: Odd
oddOrEvenNumber(-4); // Output: Even
oddOrEvenNumber(-9);    
oddOrEvenNumber(0);  // Output: Zero