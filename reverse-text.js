function reverseText() {
    let guestInput = prompt('Введите текст');

    return guestInput.split('').reverse().join('')
}