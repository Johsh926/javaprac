function coinFlip(){
  const computerFlip = Math.random();
  let computerChoice = ''; //heads or tails

  if (computerFlip <= 0.5){
    computerChoice = 'Heads';
  } else {
    computerChoice = 'Tails';
  }

  return computerChoice;
}

function coinGame(playerChoice){
  let computerChoice = coinFlip();
  let result = '';

  if (playerChoice === 'Heads'){
    if(computerChoice === 'Heads'){
      result = 'You guessed right!';
    }else{
      result = 'You guessed wrong!';
    }
  } else if (playerChoice === 'Tails'){
    if(computerChoice === 'Tails'){
      result = 'You guessed right!';
    }else{
      result = 'You guessed wrong!';
    }
  }
  alert(`You picked ${playerChoice}. And computer picked ${computerChoice}. ${result}`)
}