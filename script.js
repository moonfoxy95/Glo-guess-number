let guessNumber = function () {
  let attemptsNumber = 3;
  let continueGame = true;

  let getRandomInt = function (min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  let playAgain = function (userAnswer) {
    if (userAnswer === true) {
      return;
    } else {
      continueGame = false;
      return alert('Игра завершена!');
    }
  }

  let getGuess = function (hiddenNumber, attempts) {
    let result;
    let inputNumber = prompt(`${attempts}/${attemptsNumber} | Угадай число от 1 до 100 (${hiddenNumber})`);
    console.log('inputNumber: ', inputNumber);

    if (inputNumber === null) {
      continueGame = false;
      result = alert('Отмены игры.');
    } else if (inputNumber == hiddenNumber) {
      result = confirm('Вы угадали! Хотите сыграть еще?');
      playAgain(result);
    } else {
      if (inputNumber > hiddenNumber) {
        result = alert(`${attempts}/${attemptsNumber} | Загаданное число меньше.`);
      } else if (inputNumber < hiddenNumber) {
        result = alert(`${attempts}/${attemptsNumber} | Загаданное число больше.`);
      }

      --attempts
      console.log('attempts: ', attempts);

      if (attempts === 0) {
        result = confirm('Попытки закончились, хотите сыграть еще?');
        playAgain(result);
        return;
      }

      getGuess(hiddenNumber, attempts);
    }

    return result;
  }

  while (continueGame === true) {
    getGuess(getRandomInt(1, 100), attemptsNumber);
  }
}

guessNumber();