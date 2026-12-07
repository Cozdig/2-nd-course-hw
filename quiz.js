function quizGame() {
    const quiz = [
        {
            question: "Какой цвет небо?",
            options: ["1. Красный", "2. Синий", "3. Зеленый"],
            correctAnswer: 2 // номер правильного ответа
        },
        {
            question: "Сколько дней в неделе?",
            options: ["1. Шесть", "2. Семь", "3. Восемь"],
            correctAnswer: 2
        },
        {
            question: "Сколько у человека пальцев на одной руке?",
            options: ["1. Четыре", "2. Пять", "3. Шесть"],
            correctAnswer: 2
        }
    ];

    let correctAnswers = 0;

    for (const item of quiz) {
        alert(item.question);
        const answer = prompt(item.options.join("\n"));
        if (answer == item.correctAnswer) {
        correctAnswers += 1;
        }
    }

    alert(`Правильных ответов: ${correctAnswers} из ${quiz.length}`);
    return correctAnswers;
}

// 1
let arr = [1, 5, 4, 10, 0, 3];

for (let i = 0; i < arr.length; i++) {
  console.log(arr[i]);
  if (arr[i] === 10) break;
}

// 2
arr = [1, 5, 4, 10, 0, 3];
console.log(arr.indexOf(4));

// 3
arr = [1, 3, 5, 10, 20];
console.log(arr.join(' '));

// 4 
const result = [];

for (let i = 0; i < 3; i++) {
  const row = [];
  for (let j = 0; j < 3; j++) {
    row.push(1);
  }
  result.push(row);
}

console.log(result);

// 5
arr = [1, 1, 1];
arr.push(2, 2, 2);
console.log(arr);

// 6 
arr = [9, 8, 7, 'a', 6, 5];

arr.sort();
const filtered = arr.filter(item => item !== 'a');

console.log(filtered);

// 7
arr = [9, 8, 7, 6, 5];
const guess = Number(prompt('Угадай число:'));

if (arr.includes(guess)) {
  alert('Угадал');
} else {
  alert('Не угадал');
}

// 8
const str = 'abcdef';
const reversed = str.split('').reverse().join('');
console.log(reversed);

// 9
arr = [[1, 2, 3], [4, 5, 6]];
const flat = [...arr[0], ...arr[1]];
console.log(flat);

// 10
arr = [3, 7, 1, 9, 4, 2];

for (let i = 0; i < arr.length - 1; i++) {
  console.log(arr[i] + arr[i + 1]);
}

// 11
function squares(nums) {
  return nums.map(n => n * n);
}

console.log(squares([1, 2, 3, 4]));

// 12 
function wordLengths(words) {
  return words.map(w => w.length);
}

console.log(wordLengths(['кот', 'собака', 'я']));

// 13
function negatives(nums) {
  return nums.filter(n => n < 0);
}

console.log(negatives([3, -1, 0, -7, 5, -2]));

// 14
arr = [];
for (let i = 0; i < 10; i++) {
  arr.push(Math.floor(Math.random() * 11));
}

const evens = arr.filter(n => n % 2 === 0);

console.log('Исходный:', arr);
console.log('Чётные:', evens);

// 15
arr = [];
for (let i = 0; i < 6; i++) {
  arr.push(Math.floor(Math.random() * 10) + 1);
}

const sum = arr.reduce((acc, n) => acc + n, 0);
const avg = sum / arr.length;

console.log('Массив:', arr);
console.log('Среднее арифметическое:', avg);