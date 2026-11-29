function letVarConst() {

    //Variables declaration
    console.log("Variables declaration");
    var a = 10;
    let b = 20;
    const c = 30;

    //Redeclaration of variables
    console.log("Redeclaration of variables");
    var a = 100; // Redeclaration is allowed for var
    //let b = 200; // Redeclaration is not allowed for let
    //const c = 300; // Redeclaration is not allowed for const 

    //Reassignment of variables
    console.log("Reassignment of variables");
    a = 20;
    b = 40; // Reassignment is allowed for let
    //c = 60; // Reassignment is not allowed for const. TypeError: Assignment to constant variable.
    console.log("Value of a: " + a); // Output: 20
    console.log("Value of b: " + b); // Output: 40
   //console.log("Value of c: " + c); // Output: 20

   //Block scope
   console.log("Block scope");
   if (true) {
       var x = 1; 
       let y = 2;
       const z = 3;
       console.log("Inside block - x: " + x); // Output: 1
       console.log("Inside block - y: " + y); // Output: 2
       console.log("Inside block - z: " + z); // Output: 3
   }
       console.log("Outside block - x: " + x); // Output: 1
       //console.log("Outside block - y: " + y); // ReferenceError: y is not defined
       //console.log("Outside block - z: " + z); // ReferenceError: z is not defined

    //Hoisting
    console.log("Hoisting");
    console.log("Value of i: " + i ); // Output: undefined
    var i = 10;
    //console.log("Value of j: " + j); // ReferenceError: Cannot access 'j' before initialization
    //let j = 20;
    //console.log("Value of k: " + k); // ReferenceError: Cannot access 'k' before initialization
    //const k = 30;         
}

letVarConst();