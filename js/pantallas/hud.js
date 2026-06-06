// Clase que representa los elementos hud del juego, barra de vida y marcador

export class HUD {

    constructor(jugador, nivelActual) {

        this.jugador = jugador; // Obtiene el jugador

        // Numero de nivel (empieza en 0, mostramos +1)
        this.nivelActual = nivelActual;

        // Referencias a los elementos HTML de VIDA
        this.relleno = document.getElementById('hud-barra-relleno');
        this.numero  = document.getElementById('hud-numero');

        // Referencias al marcador
        this.elNivel  = document.getElementById('marcador-nivel');
        this.elTiempo = document.getElementById('marcador-tiempo');
    }

    // Metodo para establecer nivel actual en marcador

    setNivel(n) {
        this.nivelActual = n; // Obtiene nivel
        this.elNivel.textContent = "NIVEL " + (n + 1); // Suma 1
    }

    // Metodo para establecer el tiempo en el marcador

    setTiempo(segundos) {
        // Obtiene minutos y segundos
        const m = Math.floor(segundos / 60).toString().padStart(2, '0');
        const s = (segundos % 60).toString().padStart(2, '0');
        this.elTiempo.textContent = m + ":" + s; // Muestra tiempo
    }

    // Metodo para dibujar la barra de vida

    dibujar() {

        // Obtiene porcentaje
        const porcentaje = this.jugador.vida / this.jugador.vidaMaxima;
        
        // Ancho de la barra
        this.relleno.style.width = (porcentaje * 100) + '%';

        // Color según vida
        if (porcentaje > 0.6)      this.relleno.style.background = '#2d8a2d';
        else if (porcentaje > 0.3) this.relleno.style.background = '#c8a000';
        else                        this.relleno.style.background = '#b91c1c';

        // Número de vida
        this.numero.textContent = Math.ceil(this.jugador.vida);
    }
    
}