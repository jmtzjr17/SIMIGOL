import { getHitbox } from "../utils/hitbox.js";

export class BolaNieve {

    constructor(IDpanel, x, y, velocidad = 4, debug = false) {

        this.panel = document.getElementById(IDpanel);
        this.ctx = this.panel.getContext("2d");

        this.posX = x;
        this.posY = y;

        this.velocidad = velocidad;
        this.debug = debug;

        this.width = 65;
        this.height = 65;

        this.danio = 10;
        this.activa = true;

        this.tic = 0;
        this.angulo = 0;

        this.hitboxWidth = 48;
        this.hitboxHeight = 48;
        this.offsetX = 8;
        this.offsetY = 8;

        this.frames = [];

        for (let i = 0; i < 5; i++) {
            const img = new Image();
            img.src = `img/bola_nieve${i}.png`;
            this.frames.push(img);
        }
    }

    avanzar() {

        this.posX -= this.velocidad;

        this.tic++;

        this.angulo -= this.velocidad * 0.035;

        if (this.posX + this.width < 0) {
            this.activa = false;
        }
    }

    dibujar() {

        const frame = Math.floor(this.tic / 5) % this.frames.length;
        const img = this.frames[frame];

        this.ctx.save();

        this.ctx.translate(
            this.posX + this.width / 2,
            this.posY + this.height / 2
        );

        this.ctx.rotate(this.angulo);

        this.ctx.drawImage(
            img,
            -this.width / 2,
            -this.height / 2,
            this.width,
            this.height
        );
    
        this.ctx.restore();

        if (this.debug) {
            const hb = getHitbox(this);

            this.ctx.strokeStyle = "cyan";
            this.ctx.lineWidth = 2;
            this.ctx.strokeRect(hb.x, hb.y, hb.width, hb.height);
        }
    }
}