let hamletText, allHamletWords;

let yOffset = 0;

async function setup() {
    hamletText = await loadStrings('assets/hamlet.txt');

    createCanvas(600, 600);

    frameRate(3);
    
    textAlign(LEFT, TOP)

    allHamletWords = getWords(hamletText);

    background(255);

    displayText('Hamlet', 0, yOffset);
    displayText('Ophelia', 0, yOffset);
    displayText('Horatio', 0, yOffset);
    displayText('Denmark', 0, yOffset);
}

/**
 * 
 * @param {String[]} arrayOfStrings 
 * @returns all the words in the array of different strings.
 */
function getWords(arrayOfStrings) {
    let words ;

    for (Line of arrayOfStrings) {
        words += splitTokens(Line, ', .!?;:"-');
    }

    words = words.split(",")

    return words
}

/**
 * 
 * @param {String[]} arrayOfWords An array of seperate word.
 * @param {String} keyWord The word that is being searched for.
 * @returns {Int} The amount of times that word appears.
 */
function countOccurrences(arrayOfWords, keyWord) {
    let wordsFound = 0;

    for (word of arrayOfWords) {  
        if (word.toLowerCase() === keyWord.toLowerCase()) {
            wordsFound++;
        }
    }

    return wordsFound;
}

function displayText(keyWord, x, y) {
    let fontSize = countOccurrences(allHamletWords, keyWord);
    textSize(fontSize);

    text(keyWord, x, y);

    yOffset += fontSize;
}

function draw() {

}