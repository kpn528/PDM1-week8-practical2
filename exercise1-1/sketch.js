let imbdReviews, parts; 
let line = 0;

async function setup() {
    imbdReviews = await loadStrings('assets/imdb_labelled.txt')

    createCanvas(600, 600);

    frameRate(60)
    textAlign(LEFT, TOP)
    textSize(35)
}

function draw() {
    background(0);

    parts = imbdReviews[line].split("\t");

    if (parts[1] === '1') {
        fill(0, 255, 0);
    } else {
        fill(255, 0, 0)
    }
    
    text(parts[0], 0, 0, width)

    line++
}