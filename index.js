function randomDice() {
  const randomNumber1 = Math.floor(Math.random() * 6) + 1;
  const randomNumber2 = Math.floor(Math.random() * 6) + 1;

  let randomDiceImage = "./images/dice" + randomNumber1 + ".png";
  let randomDiceImage2 = "./images/dice" + randomNumber2 + ".png";

  let dice1 = document.querySelectorAll("img")[0];
  let dice2 = document.querySelectorAll("img")[1];

  dice1.setAttribute("src", randomDiceImage);
  dice2.setAttribute("src", randomDiceImage2);
}

const rollButton = document.getElementById("button");


rollButton.addEventListener("click", function(){

    const rolling = setInterval(randomDice, 100);

    setTimeout(function(){
    clearInterval(rolling);
    randomDice();
    }, 2500);
});


