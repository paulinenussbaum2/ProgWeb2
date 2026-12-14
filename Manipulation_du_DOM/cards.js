const cards = [...document.querySelectorAll(".deck playing-card")];

function clearSelection() {
    const deck = document.querySelector(".deck");

    const allCards = deck.querySelectorAll("playing-card");

    allCards.forEach((card) => {
        card.classList.remove("selected");

    });
}

const btnAceSpade = document.querySelector("#select-ace-spade");

btnAceSpade.addEventListener("click", () => {

    clearSelection();

    const aceSpadeCard = document.querySelector("#SPADE-ACE");

    aceSpadeCard.classList.add('selected');
});

const btnHearts = document.querySelector("#select-hearts");

btnHearts.addEventListener("click", () => {

    clearSelection();

    const heartsCard = document.querySelectorAll(".heart");

    heartsCard.forEach((card) => {
        card.classList.add("selected");

    });
});

const btnRedCards = document.querySelector("#select-red");

btnRedCards.addEventListener("click", () => {

    clearSelection();

    const redCard = document.querySelectorAll(".heart, .diamond");

    redCard.forEach((card) => {
        card.classList.add("selected");

    });
});

const btnFaceCard = document.querySelector("#select-face-cards");

btnFaceCard.addEventListener("click", () => {

    clearSelection();

    const faceCard = document.querySelectorAll("[data-face-card]");

    faceCard.forEach((card) => {
        card.classList.add("selected");

    });
});

const btnRedFaceCard = document.querySelector("#select-red-face-cards");

btnRedFaceCard.addEventListener("click", () => {

    clearSelection();

    const redFaceCard = document.querySelectorAll(".heart[data-face-card], .diamond[data-face-card]");

    redFaceCard.forEach((card) => {
        card.classList.add("selected");

    });
});




const btnNotSpades = document.querySelector("#select-not-spades");

btnNotSpades.addEventListener("click", () => {

    clearSelection();

    const notSpadeCard = document.querySelectorAll("playing-card:not(.spade)");

    notSpadeCard.forEach((card) => {
        card.classList.add("selected");

    });
});

function shuffleInPlace(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

const btnDraw = document.querySelector("#draw-hand");
const handContainer = document.querySelector("#hand");

btnDraw.addEventListener("click", () => {

const copyCards = [...cards];
shuffleInPlace(copyCards);

const fiveCards = copyCards.slice(0,5);

const handCards = fiveCards.map((card) => {
    const clone = card.cloneNode(true);

    clone.removeAttribute("id");

    clone.classList.remove("selected");

    return clone;
})
handContainer.replaceChildren(...handCards);

});

/* on fais toujours le mêm code on aurait pu faire une methode fonction c mieu 

const btnSpade = document.querySelector('#select-ace-spade');
btnSpade.addEventListener('click', () => selectCards('#SPADE-ACE))
*/

