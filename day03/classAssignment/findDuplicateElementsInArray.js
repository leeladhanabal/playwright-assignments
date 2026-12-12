function findDuplicateElementsInArray(arr) {
    arr.sort();
    let duplicates = [];
    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] === arr[i + 1]) {
            duplicates.push(arr[i]);
        }
    }
    if (duplicates.length > 0) {
        console.log("Duplicate elements in the array: " + duplicates);
    }
    else{
        console.log("No duplicate elements found in the array.");
    }
}

findDuplicateElementsInArray([10, 20, 30, 20, 40, 10, 50]);
findDuplicateElementsInArray([5, 3, 8, 3, 5, 9]);
findDuplicateElementsInArray([1, 2, 3, 4]);
findDuplicateElementsInArray([7,7,7,2]);