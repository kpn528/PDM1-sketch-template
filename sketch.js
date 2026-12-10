class Page {
    #background;
    #buttons;
    #texts;
    
    /**
     * Create a new page
     * @param {*} background the background asigned to the page.
     */
    constructor(background) {
        this.#background = background;

        this.#buttons = [];
        this.#texts = [];
    }

    /**
     * Add a button to the page.
     * @param {Object} button 
     */
    addButton(button) {
        this.#buttons.push(button);
    }

    /**
     * Add a text label to the page
     * @param {Object} text 
     */
    addText(text) {
        this.#texts.push(text);
    }

    createBackgroundData() {
        this.#background.createPageData();
    }

    draw() {
        this.#background.draw();

        for (let button of this.#buttons) {
            button.draw();
        }

        for (let text of this.#texts) {
            text.draw();
        }
    }

    mousePressed() {
        for (let button of this.#buttons) {
            if (button.checkClick()) {
                return;
            }
        }
    }
}

class PageManager {
    #pages;
    #currentPage;

    /**
     * A page manager to help select, load and change pages.
     */
    constructor() {
        this.#pages = {};
        this.#currentPage = null;
    }

    /**
     * Assign a new page to the page manager.
     * @param {String} name Name of the page.
     * @param {object} page The data of the page.
     */
    addPage(name, page) {
        this.#pages[name] = page;
    }

    /**
     * Load a specific page.
     * @param {String} name The name of the page.
     */
    loadPage(name) {
        if (this.#pages[name]) {
            this.#currentPage = this.#pages[name];
        }
    }

    draw() {
         if (this.#currentPage) {
            this.#currentPage.draw();
        }
    }

    mousePressed() {
        if (this.#currentPage) {
            this.#currentPage.mousePressed();
        }
    }
}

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
                y1: y1,
                y2: y1 + size,
                y3: y2 + size,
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
        for (let i = 0; i < this.#pageShapeData.length; i++) {
            noStroke()

            fill(this.#pageColourData[i]);
            quad(
                0,
                this.#pageShapeData[i]["y1"],
                0,
                this.#pageShapeData[i]["y2"],
                width,
                this.#pageShapeData[i]["y3"],
                width,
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

    #hovered;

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

        this.#hovered = false;
    }

    /**
     * Checks if the mouse is hovering over the button.
     * @returns {Boolean} Is Mouse over the button.
     */
    checkHover() {
        this.#hovered = (
            mouseX >= this.#x - this.#w / 2 &&
            mouseX <= this.#x + this.#w / 2 &&
            mouseY >= this.#y - this.#h / 2 &&
            mouseY <= this.#y + this.#h / 2
        )

        return this.#hovered
    }

    
    draw() {
        noStroke();

        this.checkHover();

        textAlign(CENTER, CENTER);
        textSize(this.#textSize);
        textFont(this.#font);

        fill(this.#buttonColour);

        rect(
            this.#x,
            this.#y,
            this.#w,
            this.#h,
            this.#tl,
            this.#tr
        );

        if (this.#hovered) {
            fill(lerpColor(color(this.#buttonColour), color(255), 0.15));
        } else {
            fill(this.#buttonColour);
        }

        rect(
            this.#x,
            this.#y,
            this.#w,
            this.#h,
            this.#tl,
            this.#tr
        );

        fill(this.#textColour);

        text(this.#textLabel, this.#x, this.#y);
    }

    checkClick() {
        if (this.checkHover()) {
            if (this.#buttonAction) {
                this.#buttonAction();
            }

            return true;
        }

        return false;
    }
}

let pageManager = new PageManager();

let page1;
let page2;

let oneStarryNightFont;

let test = new BackgroundMaker(
        ['#A0061B', '#28604C', '#FFFFCC'],
        [99, 66, 33, 20],
        45
    )

let startButton;

async function setup() {
    oneStarryNightFont = await loadFont('assets/fonts/OneStarryNight-lp45.ttf');

    createCanvas(600, 800);

    angleMode(DEGREES);
    rectMode(CENTER)
    

    page1 = new Page(
        new BackgroundMaker(
            ['#A0061B', '#28604C', '#FFFFCC'],
            [99, 66, 33, 20],
            45
        )
    );

    page1.createBackgroundData();

    page1.addButton(
        new Button(
            300, 400,
            200, 70,
            15, 15,
            '#ce7d88',
            'START',
            oneStarryNightFont,
            30,
            '#FFFFCC',
            () => pageManager.loadPage('page2')
        )
    );

    page2 = new Page(
        new BackgroundMaker(
            ['#222244', '#444477'],
            [100, 50],
            90
        )
    );

    page2.createBackgroundData();

    page2.addButton(
        new Button(
            300, 400,
            200, 70,
            15, 15,
            '#7777AA',
            'BACK',
            oneStarryNightFont,
            30,
            '#FFFFFF',
            () => pageManager.loadPage('page1')
        )
    );

    pageManager.addPage('page1', page1);
    pageManager.addPage('page2', page2);

    pageManager.loadPage('page1');
}

function draw() {
    pageManager.draw();
}

function mousePressed() {
    pageManager.mousePressed();
}