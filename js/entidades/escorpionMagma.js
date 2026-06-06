import { EnemigoBase } from "./enemigoBase.js";
import { detectarColision } from "../utils/colisiones.js";

// ============================================================================
// ESCORPIÓN MAGMA
// ----------------------------------------------------------------------------
// Enemigo del nivel volcán.
// Ataca cuando el jugador entra en su rango.
// Usa imágenes por dirección y sonido periódico.
// ============================================================================

export class EscorpionMagma extends EnemigoBase {

    constructor(IDpanel, x, y, velocidad = 6, rango = 220, danio = 14, debug = false) {
        super(
            IDpanel,
            x,
            y,
            75,
            60,
            velocidad,
            danio,
            "img/escorpion_magma_abajo.png",
            debug
        );

        this.cargarImagenesPorDireccion("escorpion_magma");

        this.rango = rango;
        this.estado = "esperando";
        this.tiempoAtaque = 0;
        this.tiempoDescanso = 0;

        this.configurarSonido("sonido_escorpion", 260, 260);
    }

    avanzar(jugador, obstaculos) {
        this.avanzarSonidoCriatura(0.45);

        const dx = jugador.posX - this.posX;
        const dy = jugador.posY - this.posY;
        const distancia = Math.sqrt(dx * dx + dy * dy);

        if (this.estado === "esperando" && distancia < this.rango) {
            this.estado = "atacando";
            this.tiempoAtaque = 80;
        }

        if (this.estado === "descansando") {
            this.tiempoDescanso--;

            if (this.tiempoDescanso <= 0) {
                this.estado = "esperando";
            }

            return;
        }

        if (this.estado === "atacando") {
            const oldX = this.posX;
            const oldY = this.posY;

            if (distancia > 0) {
                this.actualizarDireccion(dx, dy);

                this.posX += (dx / distancia) * this.velocidad;
                this.posY += (dy / distancia) * this.velocidad;
            }

            for (let obs of obstaculos) {
                if (detectarColision(this, obs)) {
                    this.posX = oldX;
                    this.posY = oldY;
                    break;
                }
            }

            this.tiempoAtaque--;

            if (this.tiempoAtaque <= 0) {
                this.estado = "descansando";
                this.tiempoDescanso = 90;
            }
        }
    }
}