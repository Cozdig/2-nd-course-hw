function rspGame() {
    const choice = ['камень', 'ножницы', 'бумага'];
    const results = ['Победил компьютер!', 'Ты победил!', 'Ничья!']
    const guestInput = prompt('Выберите номер. 1. Камень, 2. Ножницы, 3. Бумага') - 1;
    const computerInput = Math.floor(Math.random() * 3);
    let winner = 0;

    if (guestInput == computerInput) {
        winner = 2;
    } else if ((guestInput == 0 && computerInput == 1) ||
        (guestInput == 1 && computerInput == 2) ||
        (guestInput == 2 && computerInput == 0)) {
        winner = 1;
    };

    alert(`Твой выбор: ${choice[guestInput]}`);
    alert(`Выбор компьютера: ${choice[computerInput]}`);

    alert(`${results[winner]}`)
};