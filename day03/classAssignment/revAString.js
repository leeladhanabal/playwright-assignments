Str = "Hello";
let length = Str.length;
let reversedStr = "";
for (let j = length-1; j >= 0; j --){
    reversedStr = reversedStr + Str.charAt(j);
}
console.log(reversedStr);