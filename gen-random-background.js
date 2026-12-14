function backgroundChange() {
    const color = ['red', 'blue', 'green', 'black', 'white', 'yellow'];
    const index = Math.floor(Math.random() * 6);
    
    minigames.style.backgroundColor = color[index];

    aboutgames.style.backgroundColor = color[index];
};