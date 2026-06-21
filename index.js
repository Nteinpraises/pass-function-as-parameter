 // Define a function that takes another function as a parameter
    function executeFunction(func) {
        return func();
    }

    // Define a simple function
    function sayHello() {
        return "Hello, World!";
    }

    // Pass the function as a parameter
    let result = executeFunction(sayHello);
    console.log(result); // Output: Hello, World!