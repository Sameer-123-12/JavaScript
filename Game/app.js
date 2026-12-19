let userSocre = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice")
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const genCompChoice = () => {
    const options = ["rock" ,"paper" ,"scissors"];
    const randIndex = Math.floor(Math.random()*3);
    return options[randIndex];
}
 const drawGame = () => {
   
    msg.innerText = "Game was draw. Play again!";
    msg.style.backgroundColor = "#081b31";
 }
 const userWinner = (userWin, userchoice , compChoice) => {
    if(userWin){
        userSocre++;
        userScorePara.innerText= userSocre;
        msg.innerText = `You Win! Your ${userchoice} beats ${compChoice}`;
        msg.style.backgroundColor = "Green";
    }else{
        compScore++;
        compScorePara.innerText= compScore;
        msg.innerText =  `You loss!  ${compChoice} beats ${userchoice}`;
        msg.style.backgroundColor = "red";
    }
 }

const playGame = (userchoice) => {
   
    const compChoice = genCompChoice();
  
    if (userchoice === compChoice) {
        drawGame();
    } else{
      let userWin =true;
      if(userchoice === "rock"){
        userWin = compChoice === "paper" ? false : true;

      }else if ( userchoice === "paper"){
        userWin = compChoice === "scissors" ? false : true; 
      }else {
        userWin = compChoice === "rock" ? false : true; 
      }
      userWinner(userWin, userchoice , compChoice);
    }
}

choices.forEach((choice) => {
     choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
        playGame(userchoice); 
     });
});