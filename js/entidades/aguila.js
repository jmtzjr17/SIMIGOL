import { getHitbox } from "../utils/hitbox.js";
import { AudioManager } from "../utils/audioManager.js";

// ============================================================================
// ÁGUILA
// ----------------------------------------------------------------------------
// Criatura voladora.
// Se mueve desde un punto central hacia una dirección en forma de cruz,
// vuelve al centro y elige otra dirección aleatoria.
// Tiene sonido periódico.
// ============================================================================

export class Aguila {

    constructor(IDpanel, x, y, velocidad, rango, danio, debug = false) {
        this.panel = document.getElementById(IDpanel);
        this.ctx = this.panel.getContext("2d");

        this.centroX = x;
        this.centroY = y;

        this.posX = x;
        this.posY = y;

        this.velocidad = velocidad;
        this.rango = rango;
        this.danio = danio;
        this.debug = debug;

        this.width = 70;
        this.height = 70;

        this.hitboxWidth = 45;
        this.hitboxHeight = 45;
        this.offsetX = 12;
        this.offsetY = 14;

        this.tic = 0;

        this.direccion = "derecha";
        this.estado = "saliendo";

        this.abajo = [];
        this.arriba = [];
        this.derecha = [];
        this.izquierda = [];

        for (let i = 0; i < 5; i++) {
            let imgAbajo = new Image();
            imgAbajo.src = `img/a_abajo${i}.png`;
            this.abajo.push(imgAbajo);

            let imgArriba = new Image();
            imgArriba.src = `img/a_arriba${i}.png`;
            this.arriba.push(imgArriba);

            let imgDerecha = new Image();
            imgDerecha.src = `img/a_derecha${i}.png`;
            this.derecha.push(imgDerecha);

            let imgIzquierda = new Image();
            imgIzquierda.src = `img/a_izquierda${i}.png`;
            this.izquierda.push(imgIzquierda);
        }

        this.elegirNuevaDireccion();

        // Sonido periódico del águila.
        this.contadorSonido = Math.floor(Math.random() * 240);
        this.intervaloSonido = 260 + Math.floor(Math.random() * 260);
    }

    avanzar(jugador, obstaculos) {
        this.tic++;
        this.avanzarSonido();

        let destinoX = this.centroX;
        let destinoY = this.centroY;

        if (this.estado === "saliendo") {
            if (this.direccion === "derecha") destinoX = this.centroX + this.rango;
            if (this.direccion === "izquierda") destinoX = this.centroX - this.rango;
            if (this.direccion === "arriba") destinoY = this.centroY - this.rango;
            if (this.direccion === "abajo") destinoY = this.centroY + this.rango;
        }

        if (this.estado === "regresando") {
            destinoX = this.centroX;
            destinoY = this.centroY;
        }

        this.moverHacia(destinoX, destinoY);

        const distanciaDestino = Math.hypot(
            destinoX - this.posX,
            destinoY - this.posY
        );

        if (distanciaDestino <= this.velocidad + 1) {
            this.posX = destinoX;
            this.posY = destinoY;

            if (this.estado === "saliendo") {
                this.estado = "regresando";
                this.invertirDireccionVisual();
            } else {
                this.elegirNuevaDireccion();
                this.estado = "saliendo";
            }
        }
    }

    avanzarSonido() {
        this.contadorSonido++;

        if (this.contadorSonido >= this.intervaloSonido) {
            AudioManager.reproducir("sonido_aguila", 0.45);

            this.contadorSonido = 0;
            this.intervaloSonido = 260 + Math.floor(Math.random() * 260);
        }
    }

    moverHacia(destinoX, destinoY) {
        const dx = destinoX - this.posX;
        const dy = destinoY - this.posY;
        const distancia = Math.hypot(dx, dy);

        if (distancia === 0) return;

        this.posX += (dx / distancia) * this.velocidad;
        this.posY += (dy / distancia) * this.velocidad;
    }

    elegirNuevaDireccion() {
        const direcciones = ["derecha", "izquierda", "arriba", "abajo"];
        this.direccion = direcciones[Math.floor(Math.random() * direcciones.length)];
    }

    invertirDireccionVisual() {
        if (this.direccion === "derecha") this.direccion = "izquierda";
        else if (this.direccion === "izquierda") this.direccion = "derecha";
        else if (this.direccion === "arriba") this.direccion = "abajo";
        else if (this.direccion === "abajo") this.direccion = "arriba";
    }

    obtenerSprites() {
        if (this.direccion === "abajo") return this.abajo;
        if (this.direccion === "arriba") return this.arriba;
        if (this.direccion === "derecha") return this.derecha;
        return this.izquierda;
    }

    dibujar() {
        const sprites = this.obtenerSprites();
        const indice = Math.floor(this.tic / 5) % sprites.length;
        const img = sprites[indice];

        this.ctx.drawImage(
            img,
            this.posX,
            this.posY,
            this.width,
            this.height
        );

        if (this.debug) {
            const hb = getHitbox(this);

            this.ctx.strokeStyle = "orange";
            this.ctx.lineWidth = 2;
            this.ctx.strokeRect(hb.x, hb.y, hb.width, hb.height);

            this.ctx.strokeStyle = "rgba(255,255,0,0.6)";
            this.ctx.strokeRect(
                this.centroX - this.rango,
                this.centroY - this.rango,
                this.rango * 2 + this.width,
                this.rango * 2 + this.height
            );
        }
    }
}