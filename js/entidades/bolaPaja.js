import { getHitbox } from "../utils/hitbox.js";

export class BolaPaja {

    constructor(IDpanel,x,y,velocidad,debug) {

        this.panel = document.getElementById(IDpanel);
        this.ctx = this.panel.getContext("2d");

        this.posX = x;
        this.posY = y;

        this.velocidad = velocidad;
        this.debug = debug;

        this.width = 70;
        this.height = 70;

        this.danio = 8;

        this.activa = true;

        this.tic = 0;

        // Ángulo para girar
        this.angulo = 0;

        // Hitbox
        this.hitboxWidth = this.width - 15;
        this.hitboxHeight = this.height - 10;
        this.offsetX = 5;
        this.offsetY = 10;

        // Frames
        this.frames = [];

        for (let i = 0; i < 5; i++) {

            const img = new Image();
            img.src = `img/bola${i}.png`;

            this.frames.push(img);
        }
    }

    avanzar() {

        this.posX -= this.velocidad;

        this.tic++;

        // Rotación visual
        this.angulo -= this.velocidad * 0.03;

        // Sale del mapa
        if (this.posX + this.width < 0) {
            this.activa = false;
        }
    }

    dibujar() {

        const frame =
            Math.floor(this.tic / 5) %
            this.frames.length;

        const img = this.frames[frame];

        this.ctx.save();

        // Centro de la bola
        this.ctx.translate(
            this.posX + this.width / 2,
            this.posY + this.height / 2
        );

        // Giro
        this.ctx.rotate(this.angulo);

        // Dibujar centrada
        if (img.complete && img.naturalWidth > 0) {

            this.ctx.drawImage(
                img,
                -this.width / 2,
                -this.height / 2,
                this.width,
                this.height
            );

        } else {

            // Respaldo si no carga la imagen
            this.ctx.fillStyle = "#c9973d";

            this.ctx.beginPath();
            this.ctx.arc(
                0,
                0,
                this.width / 2,
                0,
                Math.PI * 2
            );
            this.ctx.fill();
        }

        this.ctx.restore();

        if (this.debug) {

            const hb = getHitbox(this);

            this.ctx.strokeStyle = "yellow";
            this.ctx.lineWidth = 2;

            this.ctx.strokeRect(
                hb.x,
                hb.y,
                hb.width,
                hb.height
            );
        }
    }
}