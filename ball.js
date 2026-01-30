import p5 from "p5";

let colors = [
    // [74, 144, 217, 1],
    // [80, 200, 120, 1],
    // [255, 179, 71, 1],
    // [255, 107, 107, 1],
    // [155, 89, 182, 1],
    [91, 123, 200, 1],
    [125, 110, 201, 1],
    [170, 125, 197, 1],
    [184, 127, 179, 1],
    [173, 118, 142, 1],
];

class Ball {
    constructor(position, velocity, acceleration, color) {
        this.position = position;
        this.velocity = velocity;
        this.acceleration = acceleration;

        this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    draw(sketch) {
        // let x = this.velocity.mag() / 10;
        let x = 1;

        sketch.fill(this.color[0], this.color[1], this.color[2], x * 255);
        sketch.stroke(this.color[0], this.color[1], this.color[2], x * 255);
        sketch.circle(this.position.x, this.position.y, 1);
    }

    update(sketch, mouseClicked) {
        let newAcc;

        if (mouseClicked) {
            newAcc = p5.Vector.mult(
                p5.Vector.normalize(
                    p5.Vector.sub(
                        this.position,
                        new p5.Vector(sketch.mouseX, sketch.mouseY),
                    ),
                ),
                -2,
            );
        }

        this.velocity.add(this.acceleration);
        this.velocity.add(newAcc);

        // dampening
        this.velocity.mult(0.98);

        this.position.add(this.velocity);

        if (this.position.x < 0 || this.position.x > sketch.width - 50 / 2) {
            this.velocity.x *= -1;
        }
        if (this.position.y < 0 || this.position.y > sketch.height - 50 / 2) {
            this.velocity.y *= -1;
        }
    }
}

export default Ball;
