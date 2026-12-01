/**
 * Easy creation of a striped backgroud via a class.
 * Allows for multiple colours, alternating sizes.
 */
class BackgroundMaker {
    #colours;
    #sizes;
    #angle;

    /**
     * Creates a new background.
     * @param {Array} colours Array of alternating colours.
     * @param {Int[]} sizes Array of stripe sizes.
     * @param {Int} angle What angle the Stripes should be.
     */
    constructor(colours, sizes, angle) {
        this.#colours = colours;
        this.#sizes = sizes;
        this.#angle = angle;
    }

    /**
     * Draws the background.
     */
    draw() {
        let i = 0;
        let y1 = 0, y2 = 0, size;

        if (floor(this.#angle / 90) % 2 === 0) {
            y1 = -(width / tan(this.#angle));
        } else{
            y2 = (width / tan(this.#angle));
        }
        
        noStroke()

        while (y1 <= height || y2 <= height) {
            size = this.#sizes[i % this.#sizes.length];

            fill(this.#colours[i % this.#colours.length]);
            quad(0, y1, 0, y1 + size, width, y2 + size, width, y2);

            y1 += size;
            y2 = y1 + (width / tan(this.#angle));
            
            i++;
        }
    }
}

let oneStarryNightFont;

let test = new BackgroundMaker(
        ['#A0061B', '#28604C'],
        [99, 66, 33],
        45
    )

async function setup() {
    oneStarryNightFont = await loadFont('assets/fonts/OneStarryNight-lp45.ttf');

    createCanvas(600, 800);

    angleMode(DEGREES);
}

function draw() {
    test.draw()

    fill(255)
    textSize(200)
    textFont(oneStarryNightFont);
    text("Chrimbmas\ncard", 100, 200);
}