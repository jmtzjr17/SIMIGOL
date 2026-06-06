import { detectarColision } from "../utils/colisiones.js";
import { getHitbox } from "../utils/hitbox.js";
import { AudioManager } from "../utils/audioManager.js";

// ============================================================================
// SERPIENTE
// ----------------------------------------------------------------------------
// Criatura larga que se mueve con efecto de onda.
// También deja manchas venenosas que dañan al jugador.
// Ahora incluye sonido periódico.
// ============================================================================

export class Serpiente {

    #direccion = 1;
    #ticOnda = 0;

    constructor(
        IDpanel,
        x,
        y,
        width,
        height,
        velocidad,
        largo,
        danio,
        danioMancha,
        duracionMancha,
        separacion,
        debug
    ) {
        this.panel = document.getElementById(IDpanel);
        this.ctx = this.panel.getContext("2d");

        this.posX = x;
        this.posY = y;

        this.velocidad = velocidad;
        this.largo = largo;
        this.debug = debug;

        this.danio = danio;

        this.width = width;
        this.height = height;

        this.hitboxWidth = width;
        this.hitboxHeight = height;
        this.offsetX = 0;
        this.offsetY = 0;

        this.danioMancha = danioMancha;
        this.duracionMancha = duracionMancha;

        this.frecuenciaMancha = 8;
        this.distanciaMinimaMancha = 26;

        this.manchas = [];

        this.cabezaArriba = new Image();
        this.cabezaDerecha = new Image();
        this.cabezaAbajo = new Image();
        this.cabezaIzquierda = new Image();

        this.cabezaArriba.src = "img/SerpCabeza0.png";
        this.cabezaDerecha.src = "img/SerpCabeza1.png";
        this.cabezaAbajo.src = "img/SerpCabeza2.png";
        this.cabezaIzquierda.src = "img/SerpCabeza3.png";

        this.imagenCuerpo = new Image();
        this.imagenCola = new Image();

        this.imagenCuerpo.src = "img/SerpCuerpo.png";
        this.imagenCola.src = "img/SerpCola.png";

        this.separacionSegmentos = separacion;

        this.historial = [];

        const maxHistorial = this.largo * this.separacionSegmentos + 100;

        for (let i = 0; i < maxHistorial; i++) {
            this.historial.push({
                x: this.posX,
                y: this.posY
            });
        }

        this.valoresSeno = [
            0, 3.09, 5.878, 8.09, 9.511, 10,
            9.511, 8.09, 5.878, 3.09, 0, -3.09,
            -5.878, -8.09, -9.511, -10, -9.511, -8.09,
            -5.878, -3.09, 0
        ];

        // Sonido periódico de serpiente.
        this.contadorSonido = Math.floor(Math.random() * 220);
        this.intervaloSonido = 260 + Math.floor(Math.random() * 260);
    }

    avanzar(jugador, obstaculos) {
        this.avanzarSonido();

        if (Math.floor(Math.random() * 50) === 0) {
            this.#cambiarDireccion();
        }

        const oldX = this.posX;
        const oldY = this.posY;

        const ondear = this.valoresSeno[this.#ticOnda % this.valoresSeno.length];

        if (this.#direccion === 1) {
            this.posX += this.velocidad;
            this.posY += ondear * 0.15;
        }

        if (this.#direccion === 3) {
            this.posX -= this.velocidad;
            this.posY += ondear * 0.15;
        }

        if (this.#direccion === 0) {
            this.posY -= this.velocidad;
            this.posX += ondear * 0.15;
        }

        if (this.#direccion === 2) {
            this.posY += this.velocidad;
            this.posX += ondear * 0.15;
        }

        if (this.colisionaConObstaculos(obstaculos)) {
            this.posX = oldX;
            this.posY = oldY;
            this.#cambiarDireccion();
        }

        this.validarLimitesCanvas();

        this.historial.unshift({
            x: this.posX,
            y: this.posY
        });

        const maxHistorial = this.largo * this.separacionSegmentos + 100;

        if (this.historial.length > maxHistorial) {
            this.historial.pop();
        }

        this.actualizarManchas(jugador);

        if (this.#ticOnda % this.frecuenciaMancha === 0) {
            this.crearManchasDesdeCuerpo();
        }

        this.#ticOnda++;
    }

    avanzarSonido() {
        this.contadorSonido++;

        if (this.contadorSonido >= this.intervaloSonido) {
            AudioManager.reproducir("sonido_serpiente", 0.42);

            this.contadorSonido = 0;
            this.intervaloSonido = 260 + Math.floor(Math.random() * 260);
        }
    }

    crearManchasDesdeCuerpo() {
        for (let i = 0; i < this.largo; i++) {

            const indiceHistorial = i * this.separacionSegmentos;

            if (!this.historial[indiceHistorial]) continue;

            const segmento = this.historial[indiceHistorial];

            if (!this.existeManchaCerca(segmento.x, segmento.y)) {
                this.manchas.push({
                    posX: segmento.x,
                    posY: segmento.y,
                    width: this.width,
                    height: this.height,
                    hitboxWidth: this.width,
                    hitboxHeight: this.height,
                    offsetX: 0,
                    offsetY: 0,
                    vida: this.duracionMancha
                });
            }
        }
    }

    existeManchaCerca(x, y) {
        for (let mancha of this.manchas) {
            const dx = mancha.posX - x;
            const dy = mancha.posY - y;
            const distancia = Math.sqrt(dx * dx + dy * dy);

            if (distancia < this.distanciaMinimaMancha) {
                return true;
            }
        }

        return false;
    }

    actualizarManchas(jugador) {
        for (let mancha of this.manchas) {
            mancha.vida--;

            if (detectarColision(jugador, mancha)) {
                jugador.recibirDanio(this.danioMancha);
            }
        }

        this.manchas = this.manchas.filter(mancha => mancha.vida > 0);
    }

    dibujarManchas() {
        const ctx = this.ctx;

        for (let mancha of this.manchas) {
            const alpha = mancha.vida / this.duracionMancha;

            ctx.save();

            ctx.globalAlpha = Math.max(0.15, alpha * 0.65);

            const centroX = mancha.posX + mancha.width / 2;
            const centroY = mancha.posY + mancha.height / 2;

            const gradiente = ctx.createRadialGradient(
                centroX,
                centroY,
                4,
                centroX,
                centroY,
                mancha.width / 1.1
            );

            gradiente.addColorStop(0, "rgba(90,255,80,0.95)");
            gradiente.addColorStop(0.45, "rgba(16, 77, 18, 0.75)");
            gradiente.addColorStop(1, "rgba(10,45,10,0)");

            ctx.fillStyle = gradiente;

            ctx.beginPath();
            ctx.ellipse(
                centroX,
                centroY,
                mancha.width / 2,
                mancha.height / 2.5,
                0,
                0,
                Math.PI * 2
            );
            ctx.fill();

            ctx.restore();

            if (this.debug) {
                ctx.strokeStyle = "lime";
                ctx.lineWidth = 1;
                ctx.strokeRect(
                    mancha.posX,
                    mancha.posY,
                    mancha.width,
                    mancha.height
                );
            }
        }
    }

    colisionaConObstaculos(obstaculos) {
        for (let obs of obstaculos) {
            if (detectarColision(this, obs)) {
                return true;
            }
        }

        for (let i = 1; i < this.largo; i++) {
            const indiceHistorial = i * this.separacionSegmentos;

            if (!this.historial[indiceHistorial]) continue;

            const segmento = this.historial[indiceHistorial];

            const parteCuerpo = {
                posX: segmento.x,
                posY: segmento.y,
                width: this.width,
                height: this.height,
                hitboxWidth: this.hitboxWidth,
                hitboxHeight: this.hitboxHeight,
                offsetX: this.offsetX,
                offsetY: this.offsetY
            };

            for (let obs of obstaculos) {
                if (detectarColision(parteCuerpo, obs)) {
                    return true;
                }
            }
        }

        return false;
    }

    validarLimitesCanvas() {
        const anchoPanel = this.panel.width;
        const altoPanel = this.panel.height;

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

        if (this.posY <= 0) {
            this.posY = 0;
            this.#cambiarDireccion();
        }
    }

    dibujar() {
        this.dibujarManchas();

        for (let i = this.largo - 1; i >= 1; i--) {
            const indiceHistorial = i * this.separacionSegmentos;

            if (!this.historial[indiceHistorial]) continue;

            const segmento = this.historial[indiceHistorial];

            if (i === this.largo - 1) {
                this.ctx.drawImage(
                    this.imagenCola,
                    segmento.x,
                    segmento.y,
                    this.width,
                    this.height
                );
            } else {
                this.ctx.drawImage(
                    this.imagenCuerpo,
                    segmento.x,
                    segmento.y,
                    this.width,
                    this.height
                );
            }
        }

        this.ctx.drawImage(
            this.obtenerImagenCabeza(),
            this.posX,
            this.posY,
            this.width,
            this.height
        );

        if (this.debug) {
            const hb = getHitbox(this);

            this.ctx.strokeStyle = "purple";
            this.ctx.lineWidth = 2;
            this.ctx.strokeRect(hb.x, hb.y, hb.width, hb.height);
        }
    }

    obtenerImagenCabeza() {
        if (this.#direccion === 0) {
            return this.cabezaArriba;
        }

        if (this.#direccion === 1) {
            return this.cabezaDerecha;
        }

        if (this.#direccion === 2) {
            return this.cabezaAbajo;
        }

        return this.cabezaIzquierda;
    }

    #cambiarDireccion() {
        this.#direccion = Math.floor(Math.random() * 4);
    }
}