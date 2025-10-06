function magicRandomizer(){
  const computerRandom = Math.random();
  let magicAnswer = '';

  if(computerRandom > 0 && computerRandom < 1/20){
    magicAnswer = 'It is certain';
  } else if(computerRandom >= 1/20 && computerRandom < 2/20){
    magicAnswer = 'It is decidedly so';
  } else if(computerRandom >= 2/20 && computerRandom < 3/20){
    magicAnswer = 'Without a doubt';
  } else if(computerRandom >= 3/20 && computerRandom < 4/20){
    magicAnswer = 'Yes definitely';
  } else if(computerRandom >= 4/20 && computerRandom < 5/20){
    magicAnswer = 'You may rely on it';
  } else if(computerRandom >= 5/20 && computerRandom < 6/20){
    magicAnswer = 'As I see it, yes';
  } else if(computerRandom >= 6/20 && computerRandom < 7/20){
    magicAnswer = 'Most likely';
  } else if(computerRandom >= 7/20 && computerRandom < 8/20){
    magicAnswer = 'Outlook good';
  } else if(computerRandom >= 8/20 && computerRandom < 9/20){
    magicAnswer = 'Yes';
  } else if(computerRandom >= 9/20 && computerRandom < 10/20){
    magicAnswer = 'Signs point to yes';
  } else if(computerRandom >= 10/20 && computerRandom < 11/20){
    magicAnswer = 'Reply hazy, try again';
  } else if(computerRandom >= 11/20 && computerRandom < 12/20){
    magicAnswer = 'Ask again later';
  } else if(computerRandom >= 12/20 && computerRandom < 13/20){
    magicAnswer = 'Better not tell you now';
  } else if(computerRandom >= 13/20 && computerRandom < 14/20){
    magicAnswer = 'Cannot predict now';
  } else if(computerRandom >= 14/20 && computerRandom < 15/20){
    magicAnswer = 'Concentrate and ask again';
  } else if(computerRandom >= 15/20 && computerRandom < 16/20){
    magicAnswer = "Don't count on it";
  } else if(computerRandom >= 16/20 && computerRandom < 17/20){
    magicAnswer = 'My reply is no';
  } else if(computerRandom >= 17/20 && computerRandom < 18/20){
    magicAnswer = 'My sources say no';
  } else if(computerRandom >= 18/20 && computerRandom < 19/20){
    magicAnswer = 'Outlook not so good';
  } else if(computerRandom >= 19/20 && computerRandom < 1){
    magicAnswer = 'Very doubtful';
  }
  return magicAnswer;
}

function magicAnswer(userQuestion){
  const computerAnswer = magicRandomizer();

  alert(`Answer: ${computerAnswer}.`);
}