import { EnemigoBase } from "./enemigoBase.js";
import { detectarColision } from "../utils/colisiones.js";

// ============================================================================
// GOLEM VOLCÁNICO
// ----------------------------------------------------------------------------
// Enemigo pesado del nivel volcán.
// Persigue lentamente al jugador si entra en su rango.
// Tiene sonido periódico.
// ============================================================================

export class GolemVolcanico extends EnemigoBase {

    constructor(IDpanel, x, y, velocidad = 1.4, rango = 260, danio = 25, debug = false) {
        super(
            IDpanel,
            x,
            y,
            95,
            95,
            velocidad,
            danio,
            "img/golem_volcanico_abajo.png",
            debug
        );

        this.cargarImagenesPorDireccion("golem_volcanico");

        this.rango = rango;

        this.configurarSonido("sonido_golem", 300, 300);
    }

    avanzar(jugador, obstaculos) {
        this.avanzarSonidoCriatura(0.5);

        const dx = jugador.posX - this.posX;
        const dy = jugador.posY - this.posY;
        const distancia = Math.sqrt(dx * dx + dy * dy);

        if (distancia > this.rango || distancia === 0) return;

        const oldX = this.posX;
        const oldY = this.posY;

        this.actualizarDireccion(dx, dy);

        this.posX += (dx / distancia) * this.velocidad;
        this.posY += (dy / distancia) * this.velocidad;

        for (let obs of obstaculos) {
            if (detectarColision(this, obs)) {
                this.posX = oldX;
                this.posY = oldY;
                break;
            }
        }
    }
}