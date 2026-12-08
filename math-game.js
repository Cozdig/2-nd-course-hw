function mathGame() {
  const number1 = Math.floor(Math.random() * 10);
  const number2 = Math.floor(Math.random() * 10);
  const number3 = Math.floor(Math.random() * 10);
  const number4 = Math.floor(Math.random() * 10);
  const number5 = Math.floor(Math.random() * 5) + 1;

  const answer1 = number1 + number2;
  const answer2 = number2 - number3;
  const answer3 = number3 * number4;
  const answer4 = Math.round(number4 / number5);

  const tasks = [
    { text: `Сколько будет ${number1} + ${number2}?`, answer: answer1 },
    { text: `Сколько будет ${number2} - ${number3}?`, answer: answer2 },
    { text: `Сколько будет ${number3} * ${number4}?`, answer: answer3 },
    { text: `Сколько будет ${number4} / ${number5}?`, answer: answer4 },
  ];

  alert('Решите 4 задачки');

  let correct = 0;

  for (const task of tasks) {
    const guestAnswer = Number(prompt(task.text));

    if (guestAnswer === task.answer) {
      alert('Правильно');
      correct++;
    } else {
      alert(`Неправильно. Правильный ответ: ${task.answer}`);
    }
  }

  alert(`Правильных ответов: ${correct} из ${tasks.length}`);
}