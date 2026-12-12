//Function to return the length of the last word in the string
function string(str) {

//Trim the String
let actualString = str.trim();

//Split the string into an array of words.
let words = actualString.split(" ");

//Find the last word in the array.
let lastWord = words[words.length - 1];

//Calculate the Length of the Last Word
let lastWordLength = lastWord.length;
console.log(`The last word is "${lastWord}" with length ${lastWordLength}.`);

}

//Function to check if two strings are anagrams
function isAnagram(str1, str2) {

//Remove spaces and convert all letters to the same case
let formattedStr1 = str1.replace(/\s+/g,'').toLowerCase();
let formattedStr2 = str2.replace(/\s+/g,'').toLowerCase();

//length check
if (formattedStr1.length !== formattedStr2.length) {
    return false;
}

//Sort the Characters
let sortedString1 = formattedStr1.split('').sort().join('');
let sortedString2 = formattedStr2.split('').sort().join('');

//Compare Sorted Strings and return the result
return sortedString1 === sortedString2;
}

string("Hello World");
string(" fly me to the moon ");
console.log(isAnagram("listen", "silent"));
console.log(isAnagram("hello", "world"));
