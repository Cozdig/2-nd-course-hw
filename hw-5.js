// 1
function less(number1, number2) {
    if (number1 > number2) {
        return number2;
    } else {
        return number1;
    }
};

let number1 = 2;
let number2 = 3;

console.log(less(number1, number2));

// 2
function even(number) {
    if (number % 2 == 0) {
        return 'Число четное';
    } else {
        return 'Число нечетное';
    }
};

let a = 1;

console.log(even(a));

// 3
function squareConsole(number) {
    console.log(`${number ** 2}`);
};

function squareReturn(number) {
    return number ** 2;
};

let b = 4;

squareConsole(b);
console.log(squareReturn(b));

// 4
function askAge() {
    let age = prompt('Сколько вам лет?');
    if (age < 0) {
        return 'Вы ввели неправильное значение'
    } else if (age < 13) {
        return 'Привет друг!'
    } else {
        return 'Добро пожаловать!'
    }
};

console.log(askAge());

// 5
let isNumber = (a, b) => {return isNaN(a) || isNaN(b) ? 'Одно или оба значения не являются числом' : a * b};

let num1 = 3;
let num2 = 1;

console.log(isNumber(num1, num2));

// 6
let isNumberSquare = (a) => {return isNaN(a) ? 'Переданный параметр не является числом' : `${a} в кубе равняется ${a ** 2}`};

for (let i = 0; i <= 10; i++) {
    console.log(isNumberSquare(i));
}

// 7
function getArea() {
    return 3.14 * (this.radius ** 2)
};

function getPerimeter() {
    return 2 * 3.14 * this.radius
};

const circle1 = {
    radius : 12,
    area : getArea,
    perimeter : getPerimeter,
}

const circle2 = {
    radius : 3,
    area : getArea,
    perimeter : getPerimeter,
}

console.log(circle1.area());
console.log(circle1.perimeter());
console.log(circle2.area());
console.log(circle2.perimeter());