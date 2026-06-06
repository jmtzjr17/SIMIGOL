import { EscorpionMagma } from "./escorpionMagma.js";

// ============================================================================
// LOBO ÁRTICO
// ----------------------------------------------------------------------------
// Variante del EscorpionMagma para el nivel de nieve.
// Persigue y ataca por rango.
// Usa imágenes de lobo y sonido propio.
// ============================================================================

export class LoboArtico extends EscorpionMagma {

    constructor(
        IDpanel,
        x,
        y,
        velocidad = 5,
        rango = 260,
        danio = 15,
        debug = false
    ) {
        super(
            IDpanel,
            x,
            y,
            velocidad,
            rango,
            danio,
            debug
        );

        this.width = 80;
        this.height = 80;

        this.cargarImagenesPorDireccion("lobo");

        this.imagen.src = "img/lobo_abajo.png";

        this.configurarSonido("sonido_lobo", 240, 220);
    }
}