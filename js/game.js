const divRef = document.querySelector("#root");
const btnStart = document.querySelector(".start");
const resultOfGame = document.querySelector(".points");
const panelNode = document.querySelector(".panel");


let countCard = 20;

panelNode.addEventListener("click", event => {
    if (event.target.dataset.count === undefined) return;
    countCard = +event.target.dataset.count;
    divRef.innerHTML = markup();
})


function markup() {
    const arrColor = [];

    for (let i = 0; i < countCard/2; i++){
        const color = [getRandomNumber(0, 255), getRandomNumber(0, 255), getRandomNumber(0, 255)];
        arrColor.push(color, [...color]);
    }
    arrColor.sort(() => getRandomNumber(0, 100) - getRandomNumber(0, 100));
    
    return arrColor.map(item => `<li class="card" style="background-color: rgb(${item})"></li>`).join("");
};

divRef.innerHTML = markup();

function getRandomNumber(min, max) {
    return Math.round(Math.random() * (max - min) + min);
};


btnStart.addEventListener("click", event => {
    const cards = document.querySelectorAll(".card");
    cards.forEach(card => {
        card.classList.add("hide-card");
    })
});

let currentColors = [];
let resultPoints = 0;

divRef.addEventListener("click", (event) => {
    if (!event.target.classList.contains("card")) return;

    if (currentColors.length < 2 && event.target.classList.contains("hide-card")) {
        currentColors.push(event.target);
        event.target.classList.remove("hide-card");
    } else if(currentColors.length === 2){
        if (currentColors[0].style.backgroundColor === currentColors[1].style.backgroundColor) {
            currentColors.forEach(card => card.classList.add("empty-card"));
            resultPoints += 10;
        } else {
            currentColors.forEach(card => card.classList.add("hide-card"));
            if (resultPoints > 0) {
                resultPoints -= 5
            }
            
        }
        currentColors = [];
        printPoints();
    }
    
});

function printPoints() {
    resultOfGame.textContent = resultPoints
}