// ============================================================================
// AUDIO MANAGER
// ----------------------------------------------------------------------------
// Controla música, sonidos ambientales y efectos cortos.
// Esta versión guarda los efectos activos para poder detenerlos completamente
// al ganar, perder, cambiar de nivel o volver al menú.
// ============================================================================

export class AudioManager {

    static sonidos = {};
    static musicaActual = null;
    static lluviaActiva = null;
    static inicializado = false;

    // Aquí se guardan los efectos clonados que están sonando.
    static efectosActivos = new Set();

    static ultimoSonido = {};

    static rutas = {
        // Música
        musica_menu: "sounds/musica_menu.mp3",
        musica_creditos: "sounds/musica_creditos.mp3",

        musica_nivel1: "sounds/musica_nivel1.mp3",
        musica_nivel2: "sounds/musica_nivel2.mp3",
        musica_nivel3: "sounds/musica_nivel3.mp3",
        musica_nivel4: "sounds/musica_nivel4.mp3",
        musica_nivel5: "sounds/musica_nivel5.mp3",

        // Generales
        sonido_boton: "sounds/sonido_boton.mp3",
        reloj: "sounds/reloj.mp3",
        advertencia: "sounds/advertencia.mp3",
        item_respawn: "sounds/item_respawn.mp3",

        // Eventos
        sonido_lluvia: "sounds/sonido_lluvia.mp3",
        sonido_rayo: "sounds/sonido_rayo.mp3",
        sonido_erupcion: "sounds/sonido_erupcion.mp3",

        // Criaturas
        sonido_fantasmas: "sounds/sonido_fantasmas.mp3",
        sonido_serpiente: "sounds/sonido_serpiente.mp3",
        sonido_aguila: "sounds/sonido_aguila.mp3",
        sonido_escorpion: "sounds/sonido_escorpion.mp3",
        sonido_golem: "sounds/sonido_golem.mp3",
        sonido_calaveraIgnea: "sounds/sonido_calaveraIgnea.mp3",
        sonido_espirituHielo: "sounds/sonido_espirituHielo.mp3",
        sonido_lobo: "sounds/sonido_lobo.mp3"
    };

    static volumenes = {
        musica_menu: 0.45,
        musica_creditos: 0.45,

        musica_nivel1: 0.45,
        musica_nivel2: 0.45,
        musica_nivel3: 0.45,
        musica_nivel4: 0.45,
        musica_nivel5: 0.45,

        sonido_boton: 0.45,
        reloj: 0.65,
        advertencia: 0.8,
        item_respawn: 0.75,

        sonido_lluvia: 0.35,
        sonido_rayo: 0.9,
        sonido_erupcion: 0.85,

        sonido_fantasmas: 0.35,
        sonido_serpiente: 0.42,
        sonido_aguila: 0.45,
        sonido_escorpion: 0.45,
        sonido_golem: 0.5,
        sonido_calaveraIgnea: 0.45,
        sonido_espirituHielo: 0.45,
        sonido_lobo: 0.45
    };

    static inicializar() {

        if (this.inicializado) return;

        Object.keys(this.rutas).forEach(nombre => {
            const audio = new Audio(this.rutas[nombre]);

            audio.preload = "auto";
            audio.volume = this.volumenes[nombre] ?? 0.45;

            this.sonidos[nombre] = audio;
        });

        this.inicializado = true;
    }

    static obtener(nombre) {
        this.inicializar();
        return this.sonidos[nombre];
    }

    static setVolumen(nombre, volumen) {
        this.inicializar();

        const audio = this.sonidos[nombre];

        if (!audio) return;

        audio.volume = volumen;
        this.volumenes[nombre] = volumen;
    }

    // ------------------------------------------------------------------------
    // Sonidos cortos.
    // Se clonan para que un sonido pueda repetirse sin cortar el anterior,
    // pero ahora también se guardan para poder detenerlos todos.
    // ------------------------------------------------------------------------
    static reproducir(nombre, volumen = null, cooldown = 80) {
        this.inicializar();

        const base = this.sonidos[nombre];

        if (!base) {
            console.warn("No existe el audio:", nombre);
            return null;
        }

        const ahora = Date.now();

        if (
            this.ultimoSonido[nombre] &&
            ahora - this.ultimoSonido[nombre] < cooldown
        ) {
            return null;
        }

        this.ultimoSonido[nombre] = ahora;

        const copia = base.cloneNode();

        copia.volume = volumen !== null ? volumen : base.volume;
        copia.currentTime = 0;

        this.efectosActivos.add(copia);

        copia.addEventListener("ended", () => {
            this.efectosActivos.delete(copia);
        });

        copia.play().catch(() => {
            this.efectosActivos.delete(copia);
        });

        return copia;
    }

    // ------------------------------------------------------------------------
    // Detiene todos los efectos cortos activos:
    // criaturas, rayo, erupción, reloj, advertencia, respawn, etc.
    // ------------------------------------------------------------------------
    static detenerEfectos() {
        this.efectosActivos.forEach(audio => {
            try {
                audio.pause();
                audio.currentTime = 0;
            } catch (e) {}
        });

        this.efectosActivos.clear();
        this.ultimoSonido = {};
    }

    // ------------------------------------------------------------------------
    // Música principal.
    // ------------------------------------------------------------------------
    static reproducirMusica(nombre, volumen = 0.45) {
        this.inicializar();

        this.detenerMusica();

        const musica = this.sonidos[nombre];

        if (!musica) {
            console.warn("No existe la música:", nombre);
            return;
        }

        musica.loop = true;
        musica.volume = volumen;
        musica.currentTime = 0;

        musica.play().catch(() => {});

        this.musicaActual = musica;
    }

    static detenerMusica() {
        if (!this.musicaActual) return;

        this.musicaActual.pause();
        this.musicaActual.currentTime = 0;
        this.musicaActual = null;
    }

    // ------------------------------------------------------------------------
    // Lluvia ambiental del nivel 5.
    // ------------------------------------------------------------------------
    static iniciarLluvia(volumen = 0.35) {
        this.inicializar();

        if (this.lluviaActiva) return;

        const lluvia = this.sonidos.sonido_lluvia;

        if (!lluvia) return;

        lluvia.loop = true;
        lluvia.volume = volumen;
        lluvia.currentTime = 0;

        lluvia.play().catch(() => {});

        this.lluviaActiva = lluvia;
    }

    static detenerLluvia() {
        if (!this.lluviaActiva) return;

        this.lluviaActiva.pause();
        this.lluviaActiva.currentTime = 0;
        this.lluviaActiva = null;
    }

    // Detiene TODO lo controlado por AudioManager.
    static detenerTodo() {
        this.detenerMusica();
        this.detenerLluvia();
        this.detenerEfectos();
    }
}