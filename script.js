let guessNumber = function () {
  let attemptsNumber = 3;
  let continueGame = true;

  let getRandomInt = function (min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  let getGuess = function (hiddenNumber, attempts) {
    let inputNumber = prompt(`${attempts}/${attemptsNumber} | Угадай число от 1 до 100 (${hiddenNumber})`);
    console.log('inputNumber: ', inputNumber);

    if (inputNumber === null) {
      continueGame = false;
    } else if (inputNumber == hiddenNumber) {
      continueGame = confirm('Вы угадали! Хотите сыграть еще?');
    } else {
      if (inputNumber > hiddenNumber) {
        alert(`${attempts}/${attemptsNumber} | Загаданное число меньше.`);
      } else if (inputNumber < hiddenNumber) {
        alert(`${attempts}/${attemptsNumber} | Загаданное число больше.`);
      }

      --attempts;
      console.log('attempts: ', attempts);

      if (attempts === 0) {
        continueGame = confirm('Попытки закончились, хотите сыграть еще?');
        return;
      }

      getGuess(hiddenNumber, attempts);
    }
  }

  getGuess(getRandomInt(1, 100), attemptsNumber);

  if (continueGame === true) {
    guessNumber();
  } else {
    alert('Игра завершена!');
  }
}

guessNumber();