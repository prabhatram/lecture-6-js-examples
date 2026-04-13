function variablesExample(){
    if(true){
        var name = "John"; // Old style variable declaration. Not recommended in modern JavaScript.
        let age = 30; // New style variable declaration. Block-scoped - Meaning, it is accessible only within the block it is defined.
        const PI = 3.14; // Constant variable. Block-scoped.
    }

name = "Jane"; // This will work because 'name' is declared with 'var' and is function-scoped.
console.log("Name:", name);
//console.log("Age:", age);
//console.log("PI:", PI);
}
variablesExample();