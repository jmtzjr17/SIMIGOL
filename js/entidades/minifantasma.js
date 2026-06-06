import { detectarColision } from "../utils/colisiones.js";
import { getHitbox } from "../utils/hitbox.js";
import { AudioManager } from "../utils/audioManager.js";

// ============================================================================
// MINI FANTASMA
// ----------------------------------------------------------------------------
// Variante pequeña del fantasma.
// Tiene movimiento aleatorio de 8 direcciones y sonido periódico más bajo.
// ============================================================================

export class MiniFantasma {

    #direccion = 0;

    constructor(IDpanel, x, y, velocidad = 5, debug) {
        this.panel = document.getElementById(IDpanel);
        this.ctx = this.panel.getContext("2d");

        this.posX = x;
        this.posY = y;

        this.velocidad = velocidad;
        this.debug = debug;

        this.danio = 10;

        this.width = 25;
        this.height = 25;

        this.hitboxWidth = this.width;
        this.hitboxHeight = this.height;
        this.offsetX = 0;
        this.offsetY = 0;

        this.imagenes = [];

        for (let i = 0; i < 8; i++) {
            const img = new Image();
            img.src = `img/fan0${i}.png`;
            this.imagenes.push(img);
        }

        // Sonido periódico más espaciado para no saturar,
        // porque puede haber muchos minifantasmas en pantalla.
        this.contadorSonido = Math.floor(Math.random() * 240);
        this.intervaloSonido = 360 + Math.floor(Math.random() * 360);
    }

    avanzar(jugador, obstaculos) {
        this.avanzarSonido();

        if (Math.floor(Math.random() * 10) === 0) {
            this.#cambiarDireccion();
        }

        const oldX = this.posX;
        const oldY = this.posY;

        switch (this.#direccion) {
            case 0:
                this.posY += this.velocidad;
                break;
            case 1:
                this.posX += this.velocidad;
                break;
            case 2:
                this.posY -= this.velocidad;
                break;
            case 3:
                this.posX -= this.velocidad;
                break;
            case 4:
                this.posX += this.velocidad;
                this.posY += this.velocidad;
                break;
            case 5:
                this.posX += this.velocidad;
                this.posY -= this.velocidad;
                break;
            case 6:
                this.posX -= this.velocidad;
                this.posY -= this.velocidad;
                break;
            case 7:
                this.posX -= this.velocidad;
                this.posY += this.velocidad;
                break;
        }

        obstaculos.forEach(obs => {
            if (detectarColision(this, obs)) {
                this.posX = oldX;
                this.posY = oldY;
                this.#cambiarDireccion();
            }
        });

        this.validarLimitesCanvas();
    }

    avanzarSonido() {
        this.contadorSonido++;

        if (this.contadorSonido >= this.intervaloSonido) {
            AudioManager.reproducir("sonido_fantasmas", 0.25);

            this.contadorSonido = 0;
            this.intervaloSonido = 360 + Math.floor(Math.random() * 360);
        }
    }

    validarLimitesCanvas() {
        const anchoPanel = this.panel.width;
        const altoPanel = this.panel.height;

        if (this.posY <= 0) {
            this.posY = 0;
            this.#cambiarDireccion();
        }

        if (this.posX >= anchoPanel - this.width) {
            this.posX = anchoPanel - this.width;
            this.#cambiarDireccion();
        }

        if (this.posY >= altoPanel - this.height) {
            this.posY = altoPanel - this.height;
            this.#cambiarDireccion();
        }

        if (this.posX <= 0) {
            this.posX = 0;
            this.#cambiarDireccion();
        }
    }

    dibujar() {
        const img = this.imagenes[this.#direccion];

        this.ctx.drawImage(
            img,
            this.posX,
            this.posY,
            this.width,
            this.height
        );

        if (this.debug) {
            const hb = getHitbox(this);

            this.ctx.strokeStyle = "cyan";
            this.ctx.lineWidth = 2;
            this.ctx.strokeRect(hb.x, hb.y, hb.width, hb.height);
        }
    }

    #cambiarDireccion() {
        this.#direccion = Math.floor(Math.random() * 8);
    }
}