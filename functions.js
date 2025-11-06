// Thta is a Function declaration
// A function declaration defines a named function using the function keyword.
function calcAge1(birthyear) {
    return 2038 - birthyear;
}
const age = calcAge1(1991);



//  That is a function expression
// A function expression involves assigning an anonymous or named function to a variable.
// its a function without a name - anonymous func.
// expressions produce values
const calcAge2 = function (birthyear) {
    return 2038 - birthyear
}

const age1 = calcAge1(1991);
console.log(age, age1);


// Arrow Function
const calcage3 = birthyear => 2038 - birthyear
const age3 = calcage3(1990);
console.log(age3);
// birthyear here is the parameter or placehlder



const yearsUntilretirement = birthyear => {
    const age = 2038 - birthyear;
    const retirement = 60 - age;
    return retirement;
    // console.log(retirement);
}

console.log(yearsUntilretirement(1991));


// if we have multiple parameters in ARROW function then we need to wrap them in ()

const yearsUntilretirements = (birthyear, firstname) => {
    const age = 2038 - birthyear;
    const retirement = 60 - age;
    return `${firstname} retires in ${retirement} years`;
}

console.log(yearsUntilretirements(1991, 'Jonas'));
console.log(yearsUntilretirements(1980, 'Bob'));



// Calling function inside function

const fruitPieces = function (fruits) {
    return fruits * 4;
}


const fruitProcessor = function (apples, oranges) {

    const applePieces = fruitPieces(apples);
    const orangePieces = fruitPieces(oranges);

    const juice = `Juice of ${applePieces} ApplePieces and ${orangePieces} OrangePieces`;
    return juice;

}
console.log(fruitProcessor(2, 3));


const fruitPuces = function (fruits) {
    return 4 * fruits;
}


const fruitProcesssur = function (banana, guava) {

    const bananapieces = fruitPuces(banana);
    const guavapieces = fruitPuces(guava);

    const juice = `juice ${bananapieces} ${guavapieces}`;
    return juice;
}
console.log(fruitProcesssur(5, 8));

// imp. we return juice, - means we sent back the juice value where function is called
// which is here - console.log(fruitProcesssur(5, 8));


// whats function do - A function’s job is often to do some work and give back a result — not necessarily print it,
// You can then store that result in a variable, use it in another calculation, or pass it to another function.