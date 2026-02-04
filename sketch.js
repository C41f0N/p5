// sketch.js
import p5 from "p5";
import Ball from "./ball";

let width = 1920;
let height = 1080;

let n = 10;

let mouseClicked = false;

let colors = [
    [74, 144, 217, 1],
    [80, 200, 120, 1],
    [255, 179, 71, 1],
    [255, 107, 107, 1],
    [155, 89, 182, 1],
];

// optional global mode
const s = (sketch) => {
    // sketch.mousePressed = () => {
    //     mouseClicked = true;
    // };

    // sketch.mouseReleased = () => {
    //     mouseClicked = false;
    // };

    sketch.mouseWheel = () => {};

    sketch.setup = () => {
        sketch.createCanvas(width, height);
        sketch.frameRate(30);
    };

    sketch.draw = () => {
        sketch.background(0);

        n = Math.floor((sketch.mouseX / width) * 10);

        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) {
                // let color = colors[Math.floor(Math.random() * colors.length)];

                sketch.fill("black");
                sketch.stroke("gray");
                let size = 50;
                let spacing = size + 5;
                sketch.rect(
                    500 + i * spacing - size / 2,
                    250 + j * spacing - size / 2,
                    size,
                    size,
                );

                sketch.stroke("red");

                if (Math.random() < (sketch.mouseX / width) ** 2) {
                    sketch.circle(
                        500 + i * spacing,
                        250 + j * spacing,
                        size * 0.75,
                    );
                }
            }
        }
    };
};

new p5(s);
