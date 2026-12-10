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

        this.#background.createPageData();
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

    keyPressed() {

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

    keyPressed() {
        if (this.#currentPage) {
            this.#currentPage.keyPressed();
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
 * Simple text label template.
 * Used within the 'Button' class.
 */
class TextLabel{
    #x;
    #y;
    #w;
    #h;
    #tl;
    #tr;
    #labelColour;
    #textLabel;
    #font;
    #textSize;
    #textColour;
    #strokeThickness;
    #strokeColour;

    /**
     * 
     * @param {Number} x x-coordinate of the text label.
     * @param {Number} y y-coordinate of the text label.
     * @param {Number} w width of the text label.
     * @param {Number} h height of the text label.
     * @param {Number} tl [Optional] radius of top-left corner.
     * @param {number} tr [Optional] radisu of too-right corner.
     * 
     * @param {Color} labelColour The default colour of the text label.
     * @param {String} textLabel The text on the text label.
     * @param {*} font Font of the text.
     * @param {Number} textSize The size of the text.
     * @param {Color} textColour The default colour of the text.
     * 
     * @param {Number} strokeThickness The weight of the stroke.
     * @param {Color} strokeColour The colour of the stroke.
     */
    constructor(
        x, y, w, h, tl, tr, labelColour, 
        textLabel, font, textSize, textColour, 
        strokeThickness, strokeColour
    ) 
        {
        this.#x = x;
        this.#y = y;
        this.#w = w;
        this.#h = h;
        this.#tl = tl;
        this.#tr = tr;

        this.#labelColour = labelColour;
        this.#textLabel = textLabel;
        this.#font = font;
        this.#textSize = textSize;
        this.#textColour = textColour;
        this.#labelColour = labelColour;

        this.#strokeThickness = strokeThickness;
        this.#strokeColour = strokeColour;
    }
    
    /**
     * Draws the text label onto the page.
     */
    draw() {
        strokeWeight(this.#strokeThickness);
        stroke(this.#strokeColour);

        if (alpha(this.#labelColour) === 0) {
            noStroke()
        }

        textAlign(CENTER, CENTER);
        textSize(this.#textSize);
        textFont(this.#font);

        fill(this.#labelColour);

        rect(
            this.#x,
            this.#y,
            this.#w,
            this.#h,
            this.#tl,
            this.#tr
        );

        stroke(this.#strokeColour);
        fill(this.#textColour);

        text(this.#textLabel, this.#x, this.#y);
    }

    /**
     * Changes the current button label colour.
     * @param {Color} newColour The colour to change into.
     */
    changeLabelColour(newColour) {
        this.#labelColour = newColour;
    }
}

/**
 * Simple Button Template
 */
class Button{
    #textLabel;

    #x;
    #y;
    #w;
    #h;

    #buttonColour
    #buttonAction;
    #hovered;

    /**
     * 
     * @param {Number} x x-coordinate of the text label.
     * @param {Number} y y-coordinate of the text label.
     * @param {Number} w width of the text label.
     * @param {Number} h height of the text label.
     * @param {Number} tl [Optional] radius of top-left corner.
     * @param {number} tr [Optional] radisu of too-right corner.
     * 
     * @param {Color} labelColour The default colour of the text label.
     * @param {String} textLabel The text on the text label.
     * @param {*} font Font of the text.
     * @param {Number} textSize The size of the text.
     * @param {Color} textColour The default colour of the text.
     * 
     * @param {Number} strokeThickness The weight of the stroke.
     * @param {Color} strokeColour The colour of the stroke.
     * 
     * @param {*} buttonAction The function assigned to the button.
     */
    constructor(
        buttonAction,
        x, y, w, h, tl, tr, buttonColour, 
        textLabel, font, textSize, textColour, 
        strokeThickness, strokeColour
    )
        {
        // Uses the text label as an editable template.
        this.#textLabel = new TextLabel(
            x, y, w, h, tl, tr, buttonColour, 
            textLabel, font, textSize, textColour,
            strokeThickness, strokeColour
        );

        this.#x = x;
        this.#y = y;
        this.#w = w;
        this.#h = h;

        this.#buttonColour = buttonColour;
        this.#hovered = false;
        this.#buttonAction = buttonAction;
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

    /**
     * Draws the button onto the page.
     * Changes colour (Highlights) when mouse over.
     */
    draw() {
        noStroke();

        this.checkHover();

        // If mouse is hovering over, make a lighter colour.

        let newColour;
    
        if (this.#hovered) {
            if (lightness(this.#buttonColour) > 50) {
                newColour = lerpColor(color(this.#buttonColour), color(0), 0.15);
            } else {
                newColour = lerpColor(color(this.#buttonColour), color(255), 0.15);
            }
            
        } else {
            newColour = this.#buttonColour;
        }

        this.#textLabel.changeLabelColour(newColour)

        this.#textLabel.draw()
    }

    /**
     * Checks if the user has clicked the button.
     * @returns {Boolean} Has user clicked the button.
     */
    checkClick() {
        if (this.#hovered) {
            if (this.#buttonAction) {
                this.#buttonAction();
            } else {
                console.warn("No assigned function tot he button!");
            }

            // User has clicked button.
            return true;
        }

        // User hasn't clicked button.
        return false;
    }
}

class BrickPong{
    #paddle;
    #ball;
    #bricks;

    constructor() {

    }
}

class Ball {
    #x;
    #y;
    #xVel;
    #yVel;

    constructor(x, y) {
        this.#x = x;
        this.#y = y;
        this.#xVel = random(-1, 1);
        this.#yVel = random(-1, 1);
    }

    updatePos() {

    }

    /**
     * Changes the direction the ball is going.
     * Has the chance of a small offset value so path can change over time.
     */
    #changeDirection() {
        let offsetMargin = random(0.1, -0.1);

        this.#xVel = -this.#yVel + offsetMargin;
        this.#yVel = -this.#xVel + offsetMargin;

        clamp(this.#xVel, -1, 1);
        clamp(this.#yVel, -1, 1);
    }

    checkCollision() {
        
    }
}

class Paddle {
    #x;
    #dir;

    constructor() {
        this.#x = width/2;
        this.#dir = 0;
    }

    draw() {
        noStroke();
        fill(255);

        rect(this.#x, 700, 50, 20);
    }

    #updatePos() {
        this.#x += this.#dir;
    }

    updateDir() {
        
    }
}

let pageManager = new PageManager();

let startScreen;
let page2;

let oneStarryNightFont, hennyPennyFont;

let test = new BackgroundMaker(
        ['#A0061B', '#28604C', '#FFFFCC'],
        [99, 66, 33, 20],
        45
    )

let startButton;

async function setup() {
    oneStarryNightFont = await loadFont('assets/fonts/OneStarryNight-lp45.ttf');
    hennyPennyFont = await loadFont('assets/fonts/HennyPenny-Regular.ttf')

    createCanvas(600, 800);

    angleMode(DEGREES);
    rectMode(CENTER)
    

    startScreen = new Page(
        new BackgroundMaker(
            ['#A0061B', '#28604C', '#FFFFCC'],
            [99, 66, 33, 20],
            45
        )
    );

    startScreen.addText(
        new TextLabel(
            300, 100,
            500, 150,
            0, 0,
            '#00000000',
            'A Christmas Card',
            hennyPennyFont,
            60,
            '#FFFFFF',
            10,
            '#000000'
        )
    )

    startScreen.addButton(
        new Button(
            () => pageManager.loadPage('page2'),
            150, 400,
            200, 70,
            0, 0,
            '#FFFFFF',
            'Open',
            hennyPennyFont,
            30,
            '#00FF00',
            4,
        )
    );

    page2 = new Page(
        new BackgroundMaker(
            ['#222244', '#444477'],
            [100, 50],
            90
        )
    );

    page2.addButton(
        new Button(
            () => pageManager.loadPage('startScreen'),
            300, 400,
            200, 70,
            15, 15,
            '#7777AA',
            'BACK',
            oneStarryNightFont,
            30,
            '#FFFFFF',
        )
    );

    page2.addText(
        new TextLabel(
            300, 600,
            400, 150,
            45, 0,
            '#ce7d88',
            'The quick brown fox jumped\n over the lazy dog',
            oneStarryNightFont,
            60,
            '#FFFFCC',
        )
    )

    pageManager.addPage('startScreen', startScreen);
    pageManager.addPage('page2', page2);

    pageManager.loadPage('startScreen');
}

function draw() {
    pageManager.draw();
}

function mousePressed() {
    pageManager.mousePressed();
}

function keyPressed() {

}