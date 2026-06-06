import { GolemVolcanico } from "./golemVolcanico.js";

// ============================================================================
// OSO POLAR
// ----------------------------------------------------------------------------
// Variante del GolemVolcanico para el nivel de nieve.
// Es lento, resistente visualmente y causa bastante daño.
// Como no hay sonido de oso, usa sonido de golem con volumen moderado.
// ============================================================================

export class OsoPolar extends GolemVolcanico {

    constructor(
        IDpanel,
        x,
        y,
        velocidad = 1.3,
        rango = 300,
        danio = 25,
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

        this.width = 105;
        this.height = 105;

        this.cargarImagenesPorDireccion("oso");

        this.imagen.src = "img/oso_abajo.png";

        // No tienes sonido específico de oso, por eso usa golem.
        this.configurarSonido("sonido_golem", 320, 320);
    }
}