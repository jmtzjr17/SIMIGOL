import { CalaveraIgnea } from "./calaveraIgnea.js";

// ============================================================================
// ESPÍRITU DE HIELO
// ----------------------------------------------------------------------------
// Variante de la CalaveraÍgnea para el nivel de nieve.
// Cambia imagen, tamaño y sonido.
// ============================================================================

export class EspirituHielo extends CalaveraIgnea {

    constructor(
        IDpanel,
        x,
        y,
        velocidad = 2.8,
        danio = 12,
        debug = false
    ) {
        super(
            IDpanel,
            x,
            y,
            velocidad,
            danio,
            debug
        );

        this.width = 75;
        this.height = 75;

        this.imagen.src = "img/espiritu_hielo.png";

        this.configurarSonido("sonido_espirituHielo", 260, 260);
    }
}