
// console.log(document.querySelector('.message').textContent);

// // set the message here
// document.querySelector('.message').textContent = 'Correct Number!'


// document.querySelector('.number').textContent = 13;
// document.querySelector('.score').textContent = 10;


// document.querySelector('.guess').value = 23;
// console.log(document.querySelector('.guess').value);

let score = 20;  // not const  bcz we want it to change 

const secretNumber = Math.trunc(Math.random() * 20) + 1;

document.querySelector('.check').addEventListener('click', function () {
    const guess = Number(document.querySelector('.guess').value);

    console.log(guess, typeof guess);
if(!guess){
document.querySelector('.message').textContent = "No Number⛔";
}

 score - 1; // or score--
document.querySelector('.score').textContent = score;

    // document.querySelector('.message').textContent = "Correct Number🎉";
})