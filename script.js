let guessNumber = function () {

  let inputNumber = prompt('Угадай число от 1 до 100');
  let hiddenNumber = 25;

  console.log('inputNumber: ', inputNumber);

  let getGuess = function () {
    let res;

    if (inputNumber === null) {
      res = alert('Отмены игры.');
    } else if (inputNumber == hiddenNumber) {
      res = alert('Вы угадали!');
    } else {
      if (inputNumber > hiddenNumber) {
        res = alert('Загаданное число меньше.');
      } else if (inputNumber < hiddenNumber) {
        res = alert('Загаданное число больше.');
      }
      guessNumber();
    }

    return res;
  }

  getGuess(inputNumber);
}

guessNumber();