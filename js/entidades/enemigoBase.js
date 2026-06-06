import { getHitbox } from "../utils/hitbox.js";
import { AudioManager } from "../utils/audioManager.js";

// ============================================================================
// ENEMIGO BASE
// ----------------------------------------------------------------------------
// Clase padre para enemigos que usan imagen única o una imagen por dirección.
// También incluye sistema de sonido periódico configurable.
// ============================================================================

export class EnemigoBase {

    constructor(
        IDpanel,
        x,
        y,
        width,
        height,
        velocidad,
        danio,
        imagenSrc,
        debug = false
    ) {
        this.panel = document.getElementById(IDpanel);
        this.ctx = this.panel.getContext("2d");

        this.posX = x;
        this.posY = y;

        this.width = width;
        this.height = height;

        this.velocidad = velocidad;
        this.danio = danio;
        this.debug = debug;

        this.direccion = "abajo";

        this.hitboxWidth = width * 0.75;
        this.hitboxHeight = height * 0.75;
        this.offsetX = width * 0.125;
        this.offsetY = height * 0.125;

        this.imagen = new Image();
        this.imagen.src = imagenSrc;

        this.imagenesDireccion = null;

        // Sistema de sonido periódico.
        this.sonidoCriatura = null;
        this.contadorSonido = Math.floor(Math.random() * 180);
        this.intervaloSonido = 240 + Math.floor(Math.random() * 240);
        this.intervaloMinSonido = 240;
        this.intervaloExtraSonido = 240;
    }

    cargarImagenesPorDireccion(nombreBase) {
        this.imagenesDireccion = {
            abajo: new Image(),
            arriba: new Image(),
            derecha: new Image(),
            izquierda: new Image()
        };

        this.imagenesDireccion.abajo.src = `img/${nombreBase}_abajo.png`;
        this.imagenesDireccion.arriba.src = `img/${nombreBase}_arriba.png`;
        this.imagenesDireccion.derecha.src = `img/${nombreBase}_derecha.png`;
        this.imagenesDireccion.izquierda.src = `img/${nombreBase}_izquierda.png`;
    }

    actualizarDireccion(dx, dy) {
        if (Math.abs(dx) > Math.abs(dy)) {
            this.direccion = dx > 0 ? "derecha" : "izquierda";
        } else {
            this.direccion = dy > 0 ? "abajo" : "arriba";
        }
    }

    obtenerImagenActual() {
        if (this.imagenesDireccion) {
            const img = this.imagenesDireccion[this.direccion];

            if (img && img.complete && img.naturalWidth > 0) {
                return img;
            }
        }

        return this.imagen;
    }

    configurarSonido(nombreSonido, intervaloMin = 240, intervaloExtra = 240) {
        this.sonidoCriatura = nombreSonido;
        this.intervaloMinSonido = intervaloMin;
        this.intervaloExtraSonido = intervaloExtra;

        this.contadorSonido = Math.floor(Math.random() * intervaloExtra);
        this.intervaloSonido = intervaloMin + Math.floor(Math.random() * intervaloExtra);
    }

    avanzarSonidoCriatura(volumen = 0.45) {
        if (!this.sonidoCriatura) return;

        this.contadorSonido++;

        if (this.contadorSonido >= this.intervaloSonido) {
            AudioManager.reproducir(this.sonidoCriatura, volumen);

            this.contadorSonido = 0;
            this.intervaloSonido =
                this.intervaloMinSonido +
                Math.floor(Math.random() * this.intervaloExtraSonido);
        }
    }

    dibujar() {
        const img = this.obtenerImagenActual();

        if (img.complete && img.naturalWidth > 0) {
            this.ctx.drawImage(
                img,
                this.posX,
                this.posY,
                this.width,
                this.height
            );
        }

        if (this.debug) {
            const hb = getHitbox(this);

            this.ctx.strokeStyle = "red";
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