const rock = document.getElementById("rock");
const paper = document.getElementById("paper");
const scissors = document.getElementById("scissors");
const result = document.getElementById("result");
const message = document.getElementById("message");

const choices = ["rock", "paper", "scissors"];

function play(event) {//Is created by the browser every time an event happens.
  const userChoice = event.target.id;//event.target is a reference to the DOM element that was actually clicked
  /**
event.type	The type of event (e.g. "click", "keydown", "change")
event.target	Element that started the event (you clicked)
event.currentTarget	Element the event listener was attached to
event.bubbles	If the event bubbles up the DOM
event.cancelable	If you can cancel the event
event.clientX & event.clientY	Mouse coordinates in the viewport
event.key	For keyboard events, the key pressed
event.preventDefault()	A method to cancel default browser behavior
event.stopPropagation()	Prevent bubbling up
   */
  message.innerHTML = "You selected " + userChoice + "!" + "<br/>";
  console.log(userChoice);

  const randomNumber = Math.floor(Math.random() * choices.length);
  const computerChoice = choices[randomNumber];
  console.log("Computer choice is", computerChoice);
  message.innerHTML += "The computer chose " + computerChoice + "!";

  if (computerChoice === userChoice) {
    result.innerHTML = "Draw!";
  } else if (computerChoice === "rock" && userChoice === "paper") {
    result.innerHTML = "You win!";
  } else if (computerChoice === "rock" && userChoice === "scissors") {
    result.innerHTML = "You lost!";
  } else if (computerChoice === "paper" && userChoice === "scissors") {
    result.innerHTML = "You win!";
  } else if (computerChoice === "paper" && userChoice === "rock") {
    result.innerHTML = "You lose!";
  } else if (computerChoice === "scissors" && userChoice === "rock") {
    result.innerHTML = "You win!";
  } else if (computerChoice === "scissors" && userChoice === "paper") {
    result.innerHTML = "You lose!";
  }

}

rock.addEventListener("click", play);
paper.addEventListener("click", play);
scissors.addEventListener("click", play);