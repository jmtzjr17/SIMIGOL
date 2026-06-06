import { detectarColision } from '../utils/colisiones.js';
import { getHitbox } from '../utils/hitbox.js';
import { AudioManager } from "../utils/audioManager.js";

// ============================================================================
// FANTASMA
// ----------------------------------------------------------------------------
// Enemigo que se mueve aleatoriamente en 4 direcciones.
// ============================================================================

export class Fantasma {

    #Direccion = 1;

    constructor(IDpanel, x, y, velocidad, debug) {
        this.posX = x;
        this.posY = y;
        this.velocidad = velocidad;
        this.danio = 20;

        this.debug = debug;

        this.f0 = new Image();
        this.f1 = new Image();
        this.f2 = new Image();
        this.f3 = new Image();

        this.f0.src = "img/fan00.png";
        this.f1.src = "img/fan01.png";
        this.f2.src = "img/fan02.png";
        this.f3.src = "img/fan03.png";

        this.width = 50;
        this.height = 50;

        this.hitboxWidth = this.width;
        this.hitboxHeight = this.height;
        this.offsetX = 0;
        this.offsetY = 0;

        this.panel = document.getElementById(IDpanel);

        // Sonido periódico del fantasma.
        this.contadorSonido = Math.floor(Math.random() * 180);
        this.intervaloSonido = 240 + Math.floor(Math.random() * 260);
    }

    avanzar(jugador, obstaculos) {
        this.avanzarSonido();

        if (Math.floor(Math.random() * 10) === 0) {
            this.#cambiarDireccion();
        }

        let oldX = this.posX;
        let oldY = this.posY;

        if (this.#Direccion === 0) this.posY += this.velocidad;
        if (this.#Direccion === 1) this.posX += this.velocidad;
        if (this.#Direccion === 2) this.posY -= this.velocidad;
        if (this.#Direccion === 3) this.posX -= this.velocidad;

        obstaculos.forEach(obs => {
            if (detectarColision(this, obs)) {
                this.posX = oldX;
                this.posY = oldY;
                this.#cambiarDireccion();
            }
        });

        let anchoPanel = this.panel.width;
        let altoPanel = this.panel.height;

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

    avanzarSonido() {
        this.contadorSonido++;

        if (this.contadorSonido >= this.intervaloSonido) {
            AudioManager.reproducir("sonido_fantasmas", 0.42);

            this.contadorSonido = 0;
            this.intervaloSonido = 240 + Math.floor(Math.random() * 260);
        }
    }

    dibujar() {
        const ctx = this.panel.getContext('2d');

        if (this.debug) {
            const hb = getHitbox(this);
            ctx.strokeStyle = "blue";
            ctx.strokeRect(hb.x, hb.y, hb.width, hb.height);
        }

        if (this.#Direccion === 0) {
            ctx.drawImage(this.f0, this.posX, this.posY, this.width, this.height);
        }

        if (this.#Direccion === 1) {
            ctx.drawImage(this.f1, this.posX, this.posY, this.width, this.height);
        }

        if (this.#Direccion === 2) {
            ctx.drawImage(this.f2, this.posX, this.posY, this.width, this.height);
        }

        if (this.#Direccion === 3) {
            ctx.drawImage(this.f3, this.posX, this.posY, this.width, this.height);
        }
    }

    #cambiarDireccion() {
        this.#Direccion = Math.floor(Math.random() * 4);
    }
}