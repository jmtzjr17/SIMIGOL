import { EnemigoBase } from "./enemigoBase.js";

// ============================================================================
// CALAVERA ÍGNEA
// ----------------------------------------------------------------------------
// Enemigo flotante del nivel volcán.
// Se mueve hacia puntos aleatorios del mapa.
// Tiene sonido periódico.
// ============================================================================

export class CalaveraIgnea extends EnemigoBase {

    constructor(IDpanel, x, y, velocidad = 2.5, danio = 12, debug = false) {
        super(
            IDpanel,
            x,
            y,
            65,
            65,
            velocidad,
            danio,
            "img/calavera_ignea.png",
            debug
        );

        this.destinoX = x;
        this.destinoY = y;

        this.elegirDestino();

        this.configurarSonido("sonido_calaveraIgnea", 260, 260);
    }

    avanzar(jugador, obstaculos) {
        this.avanzarSonidoCriatura(0.45);

        const dx = this.destinoX - this.posX;
        const dy = this.destinoY - this.posY;
        const distancia = Math.sqrt(dx * dx + dy * dy);

        if (distancia < 10) {
            this.elegirDestino();
            return;
        }

        this.posX += (dx / distancia) * this.velocidad;
        this.posY += (dy / distancia) * this.velocidad;
    }

    elegirDestino() {
        this.destinoX = Math.random() * (this.panel.width - this.width);
        this.destinoY = Math.random() * (this.panel.height - this.height);
    }
}