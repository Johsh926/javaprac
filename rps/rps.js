  let scoreBoard = JSON.parse(localStorage.getItem('score')) ||{
      win: 0,
      lose: 0,
      tie: 0
    }; 

  updateScoreElement(); //to show the scoreboard

  function playGame(playerMove){
    const computerMove =  pickComputerMove();
    if (playerMove === 'scissors'){
      if (computerMove === 'rock'){
        result = 'You lose';
      } else if (computerMove === 'paper'){
        result = 'You win';
      } else {
        result = 'Tie';
      }

    } else if (playerMove === 'rock'){
      if (computerMove === 'rock'){
        result = 'Tie';
      } else if (computerMove === 'paper'){
        result = 'You lose';
      } else {
        result = 'You win';
      }

    } else if (playerMove === 'paper'){
      if (computerMove === 'rock'){
        result = 'You win';
      } else if (computerMove === 'paper'){
        result = 'Tie';
      } else {
        result = 'You lose';
      }
    }

    if(result === 'You win'){
      scoreBoard.win ++;
    } else if(result === 'You lose'){
      scoreBoard.lose ++;
    } else if(result === 'Tie'){
      scoreBoard.tie ++;
    }

    const localScore = localStorage.setItem('score',   JSON.stringify(scoreBoard));

    updateResultElement();

    document.querySelector('.js-moves').innerHTML = `You Picked: ${playerMove},
    Computer Picked: ${computerMove}`;

    updateScoreElement(); //to update the score

    alert(`You picked ${playerMove}. Computer picked ${computerMove}. ${result}.
Wins: ${scoreBoard.win}, Losses: ${scoreBoard.lose}, Ties: ${scoreBoard.tie}
    `);
  }

  function updateScoreElement(){
    document.querySelector('.js-score').innerHTML = 
      `Wins: ${scoreBoard.win}, Losses: ${scoreBoard.lose}, Ties: ${scoreBoard.tie}`;
  }

  function updateResultElement(){
    document.querySelector('.js-result').innerHTML = result;
  }

   function pickComputerMove(){
    const randomNumber = Math.random();
    let computerMove = '';

    if (randomNumber >= 0 && randomNumber < 1 / 3){
        computerMove = 'rock';
    } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3){
        computerMove = 'paper';
    } else if (randomNumber >= 2 / 3 && randomNumber < 1){
        computerMove = 'scissors';
    }

    return computerMove;
  }
