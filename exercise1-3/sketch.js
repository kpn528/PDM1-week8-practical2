let foxcat, grass, rock, sand, water;
let sprites = [];
let scene;

async function setup() {
    foxcat = await loadImage("assets/foxcat.png");
    grass = await loadImage("assets/grass.png");
    rock = await loadImage("assets/rock.png");
    sand = await loadImage("assets/sand.png");
    water = await loadImage("assets/water.png");
    scene = await loadStrings("assets/scene1.txt");

    createCanvas(300, 300);
    createSprites(scene);
}

function draw() {
    for (let sprite of sprites) {
        sprite.draw();
    }
}

/**
 * Populates the sprites array with Sprite objects using the information stored in 
 * the scenes files
 * @param {string[]} tiles An array of strings storing information about the tiles 
 * that make up the scene. Each string in the array should have the format:
 * spriteName,xCoordinate,yCoordinate
 */
function createSprites(tiles) {
    for (tile of tiles) {
        let tileData = tile.split(",");

        sprites.push(new Sprite(
            getSprite(tileData[0]), 
            parseInt(tileData[1]), 
            parseInt(tileData[2])
        ))
    }
}

function getSprite(spriteName) {
    if (spriteName === 'foxcat') {
        return foxcat;
    } else if (spriteName === 'grass') {
        return grass;
    } else if (spriteName === 'rock') {
        return rock;
    } else if (spriteName === 'sand') {
        return sand;
    } else if (spriteName === 'water') {
        return water;
    }
}

/**
 * A class representing a Sprite (or tile)
 */
class Sprite {
    #x;
    #y;
    #img;

    /**
     * Creates a new Sprite
     * @param {p5.Image} img The Sprite's image
     * @param {number} x The x coordinate (CORNER mode)
     * @param {number} y The y coordinate (CORNER mode)
     */
    constructor(img, x, y) {
        this.#img = img;
        this.#x = x;
        this.#y = y;
    }

    /**
     * Draws the Sprite
     */
    draw() {
        image(this.#img, this.#x, this.#y);
    }

    /**
     * Get the x coordinate of the sprite.
     * @returns {number} The x coordinate of the sprite (CORNER mode)
     */
    getX() {
        return this.#x;
    }

    /**
     * Gets the y coordinate of the sprite.
     * @returns {number} The y coordinate of the sprite (CORNER mode)
     */
    getY() {
        return this.#y;
    }

    /**
     * Gets the y coordinate of the sprite.
     * @returns {number} The width of the sprite.
     */
    getWidth() {
        return this.#img.width;
    }

    /**
     * Gets the sprite image object
     * @returns {p5.Image} The sprite's image object
     */
    getImage() {
        return this.#img;
    }
}