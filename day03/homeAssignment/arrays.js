//Function to count the occurrences of a specific element in an array
function array(numArr, arrValue) {
const numArray = numArr;
var count = 0;
for (let i = 0; i < numArray.length; i++) {
    if (numArray[i] === arrValue) {
        count++;
    }
}
return count;
}

//Postive Validation
console.log(array([2,4,5,2,1,2],2));
console.log(array([2,4,5,2,1,2],1));

//Negative Validation
console.log(array([2,4,5,2,1,2],3));
console.log(array([2,4,5,2,1,2],0));


