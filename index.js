function rollDice() {
    const diceInput = Number(document.getElementById("diceInput").value);
    const diceResult = document.getElementById("diceResult");
    const diceImages = document.getElementById("diceImages");
    let diceValues = [];
    let images = [];
    for (let i = 0; i < diceInput; i++) {
        const randomValue = Math.floor(Math.random() * 6) + 1;
        diceValues.push(randomValue)
        images.push(`<img src="diceImages/${randomValue}.png" alt="${randomValue}.png"/>`)
    }
    diceResult.textContent = diceValues.join(", ")
    diceImages.innerHTML = images.join(" ")
}