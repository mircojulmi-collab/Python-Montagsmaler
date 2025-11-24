const wordEl = document.querySelector(".word");
const oldWordsEl = document.querySelector(".old-words");

//Wortliste
let words = [];
let currentWord = "";
let previousWords = [];

fetch("words.txt").then(function(response){
    return response.text()
}).then(function(text) {
    words = text.split(",");
});


//Das passier bein drücken des Knopfs

function onClick() {
    if(currentWord) {
        //Wenn Aktuelles Wort, dann zur Liste hinzufügen
        previousWords.push(currentWord);
        //Danach Aktualisieren der Website für Anzeige der vergangenen Wörter
        oldWordsEl.innerHTML =previousWords.join(", ")
    }
    //Neues Wort generieren und als Aktuelles speichern
    currentWord = getRandomWord();
    //Danach Aktualiesieren der Website für Anzeige des Wortes
    wordEl.innerHTML = currentWord;
}

function getRandomNumber(maxNumber) {
    return Math.floor(Math.random() * maxNumber)
}

function getRandomWord() {
    return words[getRandomNumber(words.length)];
}