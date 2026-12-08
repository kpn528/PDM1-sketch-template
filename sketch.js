/**
 * Easy creation of a striped backgroud via a class.
 * Allows for multiple colours, alternating sizes.
 */
class BackgroundMaker {
    #colours;
    #sizes;
    #angle;
    #pageShapeData;
    #pageColourData;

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

        this.#pageShapeData = [];
        this.#pageColourData = [];
    }

    /**
     * Sets up and stores the page data.
     * Stores the colours into '#pageColourData'.
     * Stores the quad data into '#pageShapeData' as an object literal.
     */
    createPageData() {
        let i = 0;
        let y1 = 0, y2 = 0, size;

        // Ensures no 'Divide by zero' errors occur
        if (floor(this.#angle) % 180 === 0) {
            this.#angle++
        }

        // Makes the stripes fill the whole page
        if (floor(this.#angle / 90) % 2 === 0) {
            y1 = -(width / tan(this.#angle));
        } else{
            y2 = (width / tan(this.#angle));
        }
        
        // Calculates and stores the data for each stripe.
        // Loops until the full page has been filled.
        while (y1 <= height || y2 <= height) {
            size = this.#sizes[i % this.#sizes.length];

            let thisColour = this.#colours[i % this.#colours.length];
            let thisShape = {
                x1: 0,
                y1: y1,
                x2: 0,
                y2: y1 + size,
                x3: width,
                y3: y2 + size,
                x4: width,
                y4: y2
            }

            this.#pageColourData.push(thisColour);
            this.#pageShapeData.push(thisShape);

            y1 += size;
            y2 = y1 + (width / tan(this.#angle));
            
            i++;
        }
    }

    /**
     * Draws the background.
     */
    draw() {
        for (let i = 0; i <= this.#pageShapeData.length; i++) {
            noStroke()

            fill(this.#pageColourData[i]);
            quad(
                this.#pageShapeData[i]["x1"],
                this.#pageShapeData[i]["y1"],
                this.#pageShapeData[i]["x2"],
                this.#pageShapeData[i]["y2"],
                this.#pageShapeData[i]["x3"],
                this.#pageShapeData[i]["y3"],
                this.#pageShapeData[i]["x4"],
                this.#pageShapeData[i]["y4"]
            )
        }
    }
}

/**
 * Simple Button Template
 */
class Button{
    #x;
    #y;
    #w;
    #h;
    #tl;
    #tr;
    #buttonColour;
    #textLabel;
    #font;
    #textSize;
    #textColour;

    #buttonAction;

    /**
     * 
     * @param {Number} x x-coordinate of the button.
     * @param {Number} y y-coordinate of the button.
     * @param {Number} w width of the button.
     * @param {Number} h height of the button.
     * @param {Number} tl [Optional] radius of top-left corner.
     * @param {number} tr [Optional] radisu of too-right corner.
     * @param {Color} buttonColour The default colour of the button.
     * @param {String} textLabel The text on the button.
     * @param {*} font Font of the text.
     * @param {Number} textSize The size of the text.
     * @param {Color} textColour The default colour of the text.
     */
    constructor(
        x, y, w, h, tl, tr, buttonColour, 
        textLabel, font, textSize, textColour,
        buttonAction
    ) 
        {
        this.#x = x;
        this.#y = y;
        this.#w = w;
        this.#h = h;
        this.#tl = tl;
        this.#tr = tr;
        this.#buttonColour = buttonColour;
        this.#textLabel = textLabel;
        this.#font = font;
        this.#textSize = textSize;
        this.#textColour = textColour;
        this.#buttonAction = buttonAction;
    }
    
    draw() {
        noStroke();

        textAlign(CENTER, CENTER);
        textSize(this.#textSize);

        fill(this.#buttonColour);

        rect(
            this.#x,
            this.#y,
            this.#w,
            this.#h,
            this.#tl,
            this.#tr
        );

        
    }
}

let oneStarryNightFont;

let test = new BackgroundMaker(
        ['#A0061B', '#28604C', '#FFFFCC'],
        [99, 66, 33, 20],
        45
    )

async function setup() {
    oneStarryNightFont = await loadFont('assets/fonts/OneStarryNight-lp45.ttf');

    createCanvas(600, 800);

    angleMode(DEGREES);
    rectMode(CENTER)
    

    test.createPageData() 
}

function draw() {
    test.draw()
}