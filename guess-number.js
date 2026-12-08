function guess() {
    const randomNumber = Math.floor(Math.random() * 100);
    let guestNumber = prompt('Угадай число от 1 до 100');

    while (randomNumber != guestNumber) {
        if (guestNumber > randomNumber) {
            guestNumber = prompt('Загаданеое число меньше');
        } else if(guestNumber < randomNumber) {
            guestNumber = prompt('Загаданное число больше');
        }
    };

    return 'Вы угадали';
}