// sketch.js
import p5 from "p5";
import Ball from "./ball";

let width = 1920;
let height = 1080;

let balls = [];
let n = 1000;

let mouseClicked = false;

function reset() {
    balls = [];

    for (let i = 0; i < n; i++) {
        balls.push(
            new Ball(
                new p5.Vector(Math.random() * width, Math.random() * height),
                new p5.Vector(Math.random() * 0, Math.random() * 0),
                new p5.Vector(0, 0),
            ),
        );
    }
}

// optional global mode
const s = (sketch) => {
    sketch.mousePressed = () => {
        mouseClicked = true;
    };

    sketch.mouseReleased = () => {
        mouseClicked = false;
    };

    sketch.mouseWheel = () => {
        console.log("HERE");
        reset();
    };

    sketch.setup = () => {
        sketch.createCanvas(width, height);
        sketch.frameRate(30);

        reset();
    };

    sketch.draw = () => {
        sketch.background(0);
        for (let i = 0; i < n; i++) {
            balls[i].update(sketch, mouseClicked);
            balls[i].draw(sketch);
        }
    };
};

new p5(s);
