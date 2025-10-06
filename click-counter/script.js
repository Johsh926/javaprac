const addCounter = document.getElementById('click-button');
const resetCounter = document.getElementById('reset-button');

document.querySelector('.click-container').addEventListener('click', function(e){
  e.preventDefault();

  let clickCounter = 0;

  if(addCounter){
    clickCounter ++;
  }

  console.log(clickCounter);
});