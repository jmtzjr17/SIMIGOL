import { getHitbox } from "../utils/hitbox.js";

// ============================================================================
// PELIGRO FIJO
// ----------------------------------------------------------------------------
// Entidad estática que puede funcionar como enemigo, obstáculo o punto visual.
// Subtipos actuales:
// - cactus
// - lava
// - munecoNieve
// - fogata
// ============================================================================

export class PeligroFijo {

    constructor(
        idPanel,
        x,
        y,
        width,
        height,
        subtipo,
        danio,
        debug
    ) {
        this.panel = document.getElementById(idPanel);
        this.ctx = this.panel.getContext("2d");

        this.posX = x;
        this.posY = y;

        this.width = width;
        this.height = height;

        this.subtipo = subtipo;

        // La fogata es visual y sirve para iluminar en nivel 5.
        // No debe causar daño.
        if (this.subtipo === "fogata") {
            this.danio = 0;
        } else {
            this.danio = danio;
        }

        this.debug = debug;

        this.hitboxWidth = width * 0.75;
        this.hitboxHeight = height * 0.75;
        this.offsetX = width * 0.125;
        this.offsetY = height * 0.125;

        this.imagen = new Image();
        this.imagen.src = this.obtenerRutaImagen();
    }

    obtenerRutaImagen() {
        if (this.subtipo === "cactus") {
            return "img/cactus.png";
        }

        if (this.subtipo === "lava") {
            return "img/lava.png";
        }

        if (this.subtipo === "munecoNieve") {
            return "img/muneco_nieve.png";
        }

        if (this.subtipo === "fogata") {
            return "img/fogata.png";
        }

        return "img/cactus.png";
    }

    avanzar() {
        // Entidad fija. Se deja el método para mantener compatibilidad
        // con el ciclo de criaturas del juego.
    }

    dibujar() {
        if (this.imagen.complete && this.imagen.naturalWidth > 0) {
            this.ctx.drawImage(
                this.imagen,
                this.posX,
                this.posY,
                this.width,
                this.height
            );
        }

        if (this.debug) {
            const hb = getHitbox(this);

            this.ctx.strokeStyle = "blue";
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