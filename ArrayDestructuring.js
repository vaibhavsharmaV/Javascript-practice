
const restaurant = {
    name: 'Classico Italiano',
    location: 'Via Angelo Tavanti 23, Frienza, Italy',
    categories: ['Italiana', 'Pizzaria', 'Vegetatian'],
    starterMenu: ['Castelio', 'Crossant', 'Roti', 'Sabzi'],
    mainMenu: ['Murga', 'Tandoori', 'Pizza', 'Pasta', 'Risotto'],

    Order: function (starterMenu, mainMenu) {
        return [this.starterMenu[starterMenu], this.mainMenu[mainMenu]];
    },


    orderPasta: function (ing1, ing2, ing3) {
        console.log(`Here is your delicious pasta with ${ing1}, ${ing2} and ${ing3}`);
    }
};


// Receive 2 return values from a function
const [starter, mainCourse] = restaurant.Order(2, 3);
console.log(starter, mainCourse);



let [main, , secondary] = restaurant.categories;
console.log(main, secondary);


// Switching variables
// const temp = main;
// main = secondary;
// secondary = temp;
// console.log(main, secondary);

[main, secondary] = [secondary, main];
console.log(main, secondary);


const arr = [1, 2, 3];

const [x, y, z] = arr;
console.log(x, y, z);
console.log(arr);


// nested destructuring
const nested = [5, 2, [7, 8]];
// const [i, , j] = nested;
const [i, , [j, k]] = nested;
console.log(i, j, k);


// Default value assigned (in case value didnt given)
const [p = 1, q = 1, r = 1] = [7, 8];
console.log(p, q, r);



// Spread Operator (eg:- ...arr)
// we used spread here to add the new item 
const newMenu = [...restaurant.mainMenu, 'Gnocci'];
console.log(newMenu);


// join 2 arrays 
const menu = [...restaurant.starterMenu, ...restaurant.mainMenu];
console.log(menu);



// IMP. - Itreables in js - arrays, strings, maps, sets but not objects
const str = "jonas";
const letter = [...str, '', 's']
console.log(letter);

// Real World Example
// const ingredients = [
//     prompt("Let's Order Pasta! Ingredient1"),
//     prompt("Ingredient2"),
//     prompt("Ingredient3"),
// ];
// console.log(ingredients);

// const luOrder = restaurant.orderPasta(...ingredients);
// ...ingredients - it will do here, write 3 elements of array ingredients and put here seprated by commas, like arguments.
//  here we use ...ingredients and not ingredients why?
// bcz if we do that (ingredients), then it will take all three prompt as 1 argument
// so the output would be :- (Here is your delicious pasta with prompt, undefined and undefined)
// but by using this (...ingredients). then it would print - (Here is your delicious pasta with prompt, prompt and prompt) 



// use spread(...) here with Objects :---
const newRestaurant = { foundedIn: 1989, ...restaurant, founder: "Guicippi" }
console.log(newRestaurant);


const restaurantcopy = { ...restaurant } // here we are copying object restaurant into new object restaurantcopy...
restaurantcopy.name = 'Restauranta Roma';
console.log(restaurant);
console.log(restaurantcopy);
