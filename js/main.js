// --------------------------- MÓDULOS --------------------------------------------
// Funciones generales
import { detectarColision } from './utils/colisiones.js';
import { AudioManager } from './utils/audioManager.js';

// Fondo
import { Fondo } from './entidades/fondo.js';

// Entidades
import { Personaje } from './entidades/personaje.js';
import { Fantasma } from './entidades/fantasma.js';
import { Obstaculo } from './entidades/obstaculo.js';
import { Zona } from './entidades/zona.js';
import { Eventos } from './entidades/eventos.js';
import { Serpiente } from './entidades/serpiente.js';
import { PeligroFijo } from './entidades/peligroFijo.js';
import { MiniFantasma } from './entidades/minifantasma.js';
import { GeneradorBolasPaja } from './entidades/generadorBolasPaja.js';
import { GeneradorBolasNieve } from './entidades/generadorBolasNieve.js';
import { Aguila } from './entidades/aguila.js';
import { EscorpionMagma } from './entidades/escorpionMagma.js';
import { GolemVolcanico } from './entidades/golemVolcanico.js';
import { CalaveraIgnea } from './entidades/calaveraIgnea.js';
import { LoboArtico } from './entidades/loboArtico.js';
import { OsoPolar } from './entidades/osoPolar.js';
import { EspirituHielo } from './entidades/espirituHielo.js';

// Ítems
import { ItemObjetivo } from './items/itemObjetivo.js';
import { PowerUp } from './items/PowerUp.js';

// Niveles
import { nivel1 } from './niveles/nivel1.js';
import { nivel2 } from './niveles/nivel2.js';
import { nivel3 } from './niveles/nivel3.js';
import { nivel4 } from './niveles/nivel4.js';
import { nivel5 } from './niveles/nivel5.js';

// Pantallas
import { HUD } from './pantallas/hud.js';
import { Victoria } from './pantallas/victoria.js';
import { GameOver } from './pantallas/gameover.js';
// -----------------------------------------------------------------------------------


// ------------------ VARIABLES PRINCIPALES ---------------------------
const canvas = document.getElementById('panel');
const DEBUG = false;

let anim;
let criaturas = [];
const niveles = [nivel1, nivel2, nivel3, nivel4, nivel5];
let nivelActual = 0;

let jugador;
let objetivo;
let itemObjetivo;
let obstaculos = [];
let fondo;
let hud;
let victoria = null;
let mostrandoVictoria = false;
let gameOver = null;
let mostrandoGameOver = false;
let mostrandoCreditos = false;
let intervaloTiempo;
let flashDanio = 0;
let zonasLentas = [];
let evento;
let powerUps = [];
let generadoresBolasPaja = [];
let generadoresBolasNieve = [];
let obstaculosParaCriaturas = [];
// -----------------------------------------------------------------------------------


// ------------------ SISTEMA DE AUDIO GENERAL ---------------------------
// Este bloque usa AudioManager para controlar la música y los sonidos globales.
// Música por nivel: se detiene al ganar, perder o volver al menú.
// Lluvia: solo se activa durante el nivel 5.
// Reloj: suena cada segundo durante los últimos 10 segundos del nivel.
const musicasNivel = [
    'musica_nivel1',
    'musica_nivel2',
    'musica_nivel3',
    'musica_nivel4',
    'musica_nivel5'
];

function reproducirSonidoBoton() {
    AudioManager.reproducir('sonido_boton', 0.45);
}

function iniciarMusicaMenu() {
    AudioManager.detenerTodo();

    // El navegador puede bloquear este audio si todavía no hubo click.
    // Por eso también se intenta activar con el primer click o tecla.
    AudioManager.reproducirMusica('musica_menu', 0.45);
}

function iniciarMusicaNivel() {
    AudioManager.detenerTodo();

    const musica = musicasNivel[nivelActual];

    if (musica) {
        AudioManager.reproducirMusica(musica, 0.45);
    }

    if (nivelActual === 4) {
        AudioManager.iniciarLluvia(0.35);
    }
}

function detenerAudioDeNivel(detenerSonidosJugador = false) {

    // Detiene música, lluvia y sonidos clonados:
    // criaturas, rayos, erupción, reloj, advertencia, etc.
    AudioManager.detenerTodo();

    // También detiene sonidos propios del jugador si se solicita:
    // ganar, morir, correr, daño, powerUps.
    if (detenerSonidosJugador && jugador) {
        jugador.detenerSonidos();
    }
}

function iniciarMusicaCreditos() {
    AudioManager.detenerTodo();
    AudioManager.reproducirMusica('musica_creditos', 0.45);
}
// -----------------------------------------------------------------------------------


// ------------------ REFERENCIAS HTML ---------------------------
const pantallaInicio = document.getElementById('pantalla-inicio');
const pantallaJuego = document.getElementById('pantalla-juego');
const btnInicio = document.getElementById('btn-inicio');
const pantallaCreditos = document.getElementById('pantalla-creditos');
const creditosContenido = document.getElementById('creditos-contenido');
const pantallaAyuda = document.getElementById('pantalla-ayuda');
const btnAyuda = document.getElementById('btn-ayuda');
const btnVolverAyuda = document.getElementById('btn-volver-ayuda');
// -----------------------------------------------------------------------------------

// ============================================================================
// DESBLOQUEO DE AUDIO DEL NAVEGADOR
// ----------------------------------------------------------------------------
// Algunos navegadores no permiten reproducir música automáticamente al cargar.
// Por eso, cuando el usuario hace el primer click o presiona una tecla,
// se intenta iniciar la música del menú si está en pantalla.
// ============================================================================

let audioDesbloqueado = false;

function desbloquearAudioInicial() {
    if (audioDesbloqueado) return;

    audioDesbloqueado = true;

    const menuVisible =
        pantallaInicio &&
        !pantallaInicio.classList.contains('oculto');

    if (menuVisible && !mostrandoCreditos) {
        iniciarMusicaMenu();
    }
}

window.addEventListener('click', desbloquearAudioInicial, { once: true });
window.addEventListener('keydown', desbloquearAudioInicial, { once: true });


// ------------------ MODO DE PRUEBA ---------------------------
const MODO_PRUEBA = false;
const NIVEL_PRUEBA = 4; // 0=nivel1, 1=nivel2, 2=nivel3, 3=nivel4, 4=nivel5

if (MODO_PRUEBA) {
    nivelActual = NIVEL_PRUEBA;
    pantallaInicio.classList.add('oculto');
    pantallaJuego.classList.remove('oculto');
    activarTeclado();
    cargarNivel(niveles[nivelActual]);
} else {
    iniciarMusicaMenu();
}
// -----------------------------------------------------------------------------------


// Cuando terminan los créditos, regresa automáticamente al menú.
if (creditosContenido) {
    creditosContenido.addEventListener('animationend', volverAlMenu);
}


// ------------------ BOTÓN JUGAR ---------------------------
btnInicio.addEventListener('click', () => {
    reproducirSonidoBoton();

    nivelActual = 0;

    pantallaInicio.classList.add('oculto');
    pantallaJuego.classList.remove('oculto');

    if (pantallaCreditos) {
        pantallaCreditos.classList.add('oculto');
    }

    document.body.requestFullscreen().then(() => {
        activarTeclado();
        cargarNivel(niveles[nivelActual]);
    }).catch(() => {
        activarTeclado();
        cargarNivel(niveles[nivelActual]);
    });
});
// ------------------------------------------------------------


// ------------------ BOTONES DE AYUDA ---------------------------
btnAyuda.addEventListener('click', () => {
    reproducirSonidoBoton();
    pantallaInicio.classList.add('oculto');
    pantallaAyuda.classList.remove('oculto');
});

btnVolverAyuda.addEventListener('click', () => {
    reproducirSonidoBoton();
    pantallaAyuda.classList.add('oculto');
    pantallaInicio.classList.remove('oculto');
});
// -------------------------------------------------------------


// ============================================================================
// CARGAR NIVEL
// ----------------------------------------------------------------------------
// Reinicia entidades, obstáculos, powerUps, HUD, objetivo, criaturas, eventos,
// generadores y temporizador.
// También inicia la música correspondiente al nivel.
// ============================================================================
function cargarNivel(nivel) {

    document.getElementById('marcador-tiempo').classList.remove('urgente');

    // Al cargar un nivel nuevo, se cancela cualquier audio pendiente
    // del nivel anterior, incluyendo sonidos de victoria, muerte o criaturas.
    detenerAudioDeNivel(true);

    mostrandoCreditos = false;
    mostrandoGameOver = false;
    mostrandoVictoria = false;

    iniciarMusicaNivel();

    fondo = new Fondo('panel', nivel.fondoSrc);
    evento = new Eventos('panel', nivel.evento, DEBUG);

    // Obstáculos físicos del mapa.
    obstaculos = [];

    nivel.obstaculos.forEach(datos => {
        obstaculos.push(
            new Obstaculo(
                'panel',
                datos.x,
                datos.y,
                datos.width,
                datos.height,
                datos.tipo,
                DEBUG
            )
        );
    });

    // Zonas lentas como lodo, nieve o lava.
    zonasLentas = [];

    if (nivel.zonasLentas) {
        nivel.zonasLentas.forEach(datos => {
            zonasLentas.push(
                new Zona(
                    'panel',
                    datos.x,
                    datos.y,
                    datos.width,
                    datos.height,
                    datos.tipo,
                    DEBUG
                )
            );
        });
    }

    // PowerUps.
    powerUps = [];

    if (nivel.powerUps) {
        nivel.powerUps.forEach(datos => {
            powerUps.push(
                new PowerUp(
                    'panel',
                    datos.x,
                    datos.y,
                    datos.tipo,
                    datos.valor,
                    datos.duracion,
                    datos.respawn,
                    datos.tiempoRespawn,
                    DEBUG
                )
            );
        });
    }

    objetivo = nivel.objetivo;

    // Personaje principal.
    jugador = new Personaje(
        'panel',
        nivel.jugador.x,
        nivel.jugador.y,
        5,
        DEBUG
    );

    // Ítem objetivo para ganar el nivel.
    itemObjetivo = new ItemObjetivo(
        'panel',
        nivel.objetivo.x,
        nivel.objetivo.y,
        'img/balon.png',
        DEBUG
    );

    // Pantallas y HUD.
    hud = new HUD(jugador, nivelActual);
    victoria = new Victoria('panel');
    gameOver = new GameOver('panel');
    hud.setNivel(nivelActual);

    // Criaturas del nivel.
    criaturas = [];

    nivel.criaturas.forEach(datos => {

        if (datos.tipo === 'Fantasma') {
            criaturas.push(
                new Fantasma(
                    'panel',
                    datos.x,
                    datos.y,
                    datos.velocidad,
                    DEBUG
                )
            );
        }

        if (datos.tipo === 'Serpiente') {
            criaturas.push(
                new Serpiente(
                    'panel',
                    datos.x,
                    datos.y,
                    datos.width,
                    datos.height,
                    datos.velocidad,
                    datos.largo,
                    datos.danio,
                    datos.danioMancha,
                    datos.duracionMancha,
                    datos.separacion,
                    DEBUG
                )
            );
        }

        if (datos.tipo === 'PeligroFijo') {
            criaturas.push(
                new PeligroFijo(
                    'panel',
                    datos.x,
                    datos.y,
                    datos.width,
                    datos.height,
                    datos.subtipo,
                    datos.danio,
                    DEBUG
                )
            );
        }

        if (datos.tipo === 'MiniFantasma') {
            criaturas.push(
                new MiniFantasma(
                    'panel',
                    datos.x,
                    datos.y,
                    datos.velocidad,
                    DEBUG
                )
            );
        }

        if (datos.tipo === 'Aguila') {
            criaturas.push(
                new Aguila(
                    'panel',
                    datos.x,
                    datos.y,
                    datos.velocidad,
                    datos.rango,
                    datos.danio,
                    DEBUG
                )
            );
        }

        if (datos.tipo === 'EscorpionMagma') {
            criaturas.push(
                new EscorpionMagma(
                    'panel',
                    datos.x,
                    datos.y,
                    datos.velocidad,
                    datos.rango,
                    datos.danio,
                    DEBUG
                )
            );
        }

        if (datos.tipo === 'GolemVolcanico') {
            criaturas.push(
                new GolemVolcanico(
                    'panel',
                    datos.x,
                    datos.y,
                    datos.velocidad,
                    datos.rango,
                    datos.danio,
                    DEBUG
                )
            );
        }

        if (datos.tipo === 'CalaveraIgnea') {
            criaturas.push(
                new CalaveraIgnea(
                    'panel',
                    datos.x,
                    datos.y,
                    datos.velocidad,
                    datos.danio,
                    DEBUG
                )
            );
        }

        if (datos.tipo === 'LoboArtico') {
            criaturas.push(
                new LoboArtico(
                    'panel',
                    datos.x,
                    datos.y,
                    datos.velocidad,
                    datos.rango,
                    datos.danio,
                    DEBUG
                )
            );
        }

        if (datos.tipo === 'OsoPolar') {
            criaturas.push(
                new OsoPolar(
                    'panel',
                    datos.x,
                    datos.y,
                    datos.velocidad,
                    datos.rango,
                    datos.danio,
                    DEBUG
                )
            );
        }

        if (datos.tipo === 'EspirituHielo') {
            criaturas.push(
                new EspirituHielo(
                    'panel',
                    datos.x,
                    datos.y,
                    datos.velocidad,
                    datos.danio,
                    DEBUG
                )
            );
        }
    });

    // Los peligros fijos también funcionan como obstáculos para las criaturas.
    const peligrosFijosComoObstaculos = criaturas.filter(criatura => {
        return criatura.constructor.name === 'PeligroFijo';
    });

    obstaculosParaCriaturas = [
        ...obstaculos,
        ...peligrosFijosComoObstaculos
    ];

    // Generadores de bolas de paja.
    generadoresBolasPaja = [];

    if (nivel.generadoresBolasPaja) {
        nivel.generadoresBolasPaja.forEach(datos => {
            generadoresBolasPaja.push(
                new GeneradorBolasPaja(
                    'panel',
                    datos.frecuencia,
                    datos.velocidad,
                    DEBUG
                )
            );
        });
    }

    // Generadores de bolas de nieve.
    generadoresBolasNieve = [];

    if (nivel.generadoresBolasNieve) {
        nivel.generadoresBolasNieve.forEach(datos => {
            generadoresBolasNieve.push(
                new GeneradorBolasNieve(
                    'panel',
                    datos.frecuencia,
                    datos.velocidad,
                    DEBUG
                )
            );
        });
    }

    cancelAnimationFrame(anim);
    gameLoop();

    let segundos = nivel.tiempoLimite;
    hud.setTiempo(segundos);

    clearInterval(intervaloTiempo);

    intervaloTiempo = setInterval(() => {
        segundos--;
        hud.setTiempo(segundos);

        if (segundos <= 10 && segundos > 0) {
            document.getElementById('marcador-tiempo').classList.add('urgente');

            // Suena una vez por segundo durante los últimos 10 segundos.
            AudioManager.reproducir('reloj', 0.65);
        }

        if (segundos <= 0) {
            clearInterval(intervaloTiempo);

            // Detiene música, lluvia y efectos del nivel.
            detenerAudioDeNivel(false);

            // Luego reproduce el sonido de morir.
            jugador.gameOver();
        }
    }, 1000);
}


// ============================================================================
// ACTUALIZA
// ----------------------------------------------------------------------------
// Bucle principal del juego. Dibuja, mueve entidades, revisa colisiones,
// controla victoria, derrota, daño, eventos y HUD.
// ============================================================================
function Actualiza() {

    // Si estamos en créditos, el juego no debe seguir corriendo.
    // Esto evita daño, movimiento de criaturas y sonidos de criaturas.
    if (mostrandoCreditos) {
        return;
    }

    const ctx = canvas.getContext('2d');

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    fondo.dibujar();

    obstaculos.forEach(obs => {
        obs.dibujar();
    });

    zonasLentas.forEach(zona => {
        zona.dibujar();
    });

    powerUps.forEach(powerUp => {
        powerUp.avanzar(obstaculos, criaturas);
        powerUp.dibujar();

        if (
            !mostrandoGameOver &&
            !mostrandoVictoria &&
            !powerUp.recogido &&
            detectarColision(jugador, powerUp)
        ) {
            powerUp.aplicar(jugador);
        }
    });

    generadoresBolasPaja.forEach(generador => {
        generador.avanzar();

        generador.bolas.forEach(bola => {
            if (detectarColision(jugador, bola)) {
                jugador.recibirDanio(bola.danio);

                if (jugador.golpeado) {
                    flashDanio = 0.5;
                    jugador.golpeado = false;
                }
            }
        });
    });

    generadoresBolasNieve.forEach(generador => {
        generador.avanzar();

        generador.bolas.forEach(bola => {
            if (detectarColision(jugador, bola)) {
                jugador.recibirDanio(bola.danio);

                if (jugador.golpeado) {
                    flashDanio = 0.5;
                    jugador.golpeado = false;
                }
            }
        });
    });

    // El gameplay solo se actualiza si no hay pantalla final activa.
    if (!mostrandoGameOver && !mostrandoVictoria) {

        jugador.velocidad = jugador.velocidadBase;

        zonasLentas.forEach(zona => {
            if (detectarColision(jugador, zona)) {
                jugador.velocidad = jugador.velocidadBase * zona.factorVelocidad;
            }
        });

        evento.avanzar(jugador, criaturas, obstaculosParaCriaturas);

        if (jugador.congelado > 0) {
            jugador.congelado--;

            jugador.incrUP = 0;
            jugador.incrRIGHT = 0;
            jugador.incrDOWN = 0;
            jugador.incrLEFT = 0;
        } else {
            if (
                jugador.incrUP !== 0 ||
                jugador.incrRIGHT !== 0 ||
                jugador.incrDOWN !== 0 ||
                jugador.incrLEFT !== 0
            ) {
                jugador.actualizarMovimiento();
            }

            jugador.avanzar();
        }

        obstaculos.forEach(obs => {
            if (detectarColision(jugador, obs)) {
                jugador.posX -= jugador.incrRIGHT - jugador.incrLEFT;
                jugador.posY -= jugador.incrDOWN - jugador.incrUP;
            }
        });

        itemObjetivo.avanzar();

        criaturas.forEach(criatura => {
            criatura.avanzar(jugador, obstaculosParaCriaturas);

            if (detectarColision(jugador, criatura)) {
                jugador.recibirDanio(criatura.danio);

                // Evento digital y nivel 5: los fantasmas pueden crear minifantasmas.
                evento.procesarColisionCriatura(
                    jugador,
                    criatura,
                    criaturas,
                    obstaculosParaCriaturas
                );
            }

            if (jugador.golpeado) {
                flashDanio = 0.5;
                jugador.golpeado = false;
            }
        });

        if (itemObjetivo.colisionaCon(jugador)) {
            itemObjetivo.recoger();
            ganarNivel();
        }
    }

    // Dibujar jugador y objetivo incluso si hay pantalla de victoria o derrota.
    jugador.dibujar();
    itemObjetivo.dibujar();

    // Las fogatas se dibujan después del evento de oscuridad, por eso aquí se omiten.
    criaturas.forEach(criatura => {
        if (
            criatura.constructor.name === 'PeligroFijo' &&
            (criatura.subtipo === 'fogata' || criatura.tipo === 'fogata')
        ) {
            return;
        }

        criatura.dibujar();
    });

    if (flashDanio > 0) {
        ctx.fillStyle = `rgba(255, 0, 0, ${flashDanio})`;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        flashDanio -= 0.05;
    }

    hud.dibujar();

    // Evento visual. En nivel 5 dibuja oscuridad, lluvia, rayos y viento.
    evento.dibujar(jugador, criaturas);

    // Fogatas encima de la oscuridad para que se vean como puntos de luz.
    criaturas.forEach(criatura => {
        if (
            criatura.constructor.name === 'PeligroFijo' &&
            (criatura.subtipo === 'fogata' || criatura.tipo === 'fogata')
        ) {
            criatura.dibujar();
        }
    });

    generadoresBolasPaja.forEach(generador => {
        generador.dibujar();
    });

    generadoresBolasNieve.forEach(generador => {
        generador.dibujar();
    });

    if (jugador.muerto && !mostrandoGameOver) {
    clearInterval(intervaloTiempo);

    // Detiene sonidos del nivel, pero deja que pueda sonar el sonido de morir
    // que se ejecuta dentro de jugador.gameOver().
    detenerAudioDeNivel(false);

    mostrandoGameOver = true;
    }

    if (mostrandoGameOver) {
        gameOver.dibujar();
    }

    if (mostrandoVictoria) {
        victoria.dibujar();
    }
}

function ganarNivel() {
    clearInterval(intervaloTiempo);

    // Detiene sonidos del nivel, criaturas, lluvia, rayos, reloj, erupciones, etc.
    // No detiene sonidos del jugador para permitir que suene "ganar".
    detenerAudioDeNivel(false);

    mostrandoVictoria = true;

    jugador.ganar();

    victoria.setJuegoCompletado(nivelActual === niveles.length - 1);

    jugador.incrUP = 0;
    jugador.incrRIGHT = 0;
    jugador.incrDOWN = 0;
    jugador.incrLEFT = 0;
}



function gameLoop() {
    Actualiza();
    anim = requestAnimationFrame(gameLoop);
}


// ------------------ TECLADO ---------------------------
function activarTeclado() {

    window.onkeydown = function(event) {
        if (mostrandoVictoria || mostrandoGameOver) {
            return;
        }

        if (jugador) {
            jugador.teclaPresionada(event.key);
        }
    };

    window.onkeyup = function(event) {
        if (mostrandoVictoria || mostrandoGameOver) {
            return;
        }

        if (jugador) {
            jugador.teclaSoltada(event.key);
        }
    };
}


// ------------------ CLICS EN CANVAS ---------------------------
canvas.addEventListener('click', (event) => {

    const rect = canvas.getBoundingClientRect();
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;

    // Botón siguiente nivel / ver créditos.
    if (mostrandoVictoria && victoria.clickEnBoton(mouseX, mouseY, victoria.botonSiguiente)) {
        reproducirSonidoBoton();

        if (nivelActual === niveles.length - 1) {
            mostrarCreditos();
            return;
        }

        mostrandoVictoria = false;
        nivelActual++;

        cargarNivel(niveles[nivelActual]);
    }

    // Botón menú desde victoria.
    if (mostrandoVictoria && victoria.clickEnBoton(mouseX, mouseY, victoria.botonMenu)) {
        reproducirSonidoBoton();
        volverAlMenu();
    }

    // Botón reintentar desde game over.
    if (mostrandoGameOver && gameOver.clickEnBoton(mouseX, mouseY, gameOver.botonReintentar)) {
        reproducirSonidoBoton();
        mostrandoGameOver = false;
        cargarNivel(niveles[nivelActual]);
    }

    // Botón menú desde game over.
    if (mostrandoGameOver && gameOver.clickEnBoton(mouseX, mouseY, gameOver.botonMenu)) {
        reproducirSonidoBoton();
        volverAlMenu();
    }
});


function mostrarCreditos() {

    if (!pantallaCreditos || !creditosContenido) return;

    // Detiene por completo el juego del nivel final.
    clearInterval(intervaloTiempo);
    cancelAnimationFrame(anim);

    // Estado especial: evita que Actualiza siga corriendo.
    mostrandoCreditos = true;
    mostrandoVictoria = false;
    mostrandoGameOver = false;

    // Detiene absolutamente todo lo del nivel:
    // criaturas, daño, rayos, lluvia, música del nivel y sonido de ganar.
    detenerAudioDeNivel(true);

    pantallaJuego.classList.add('oculto');
    pantallaCreditos.classList.remove('oculto');

    iniciarMusicaCreditos();

    creditosContenido.style.animation = 'none';
    void creditosContenido.offsetWidth;
    creditosContenido.style.animation = 'subirCreditos 55s linear forwards';
}

function volverAlMenu() {

    clearInterval(intervaloTiempo);
    cancelAnimationFrame(anim);

    mostrandoVictoria = false;
    mostrandoGameOver = false;
    mostrandoCreditos = false;

    // Detiene cualquier audio pendiente: nivel, criaturas, créditos, jugador.
    detenerAudioDeNivel(true);

    if (pantallaCreditos) {
        pantallaCreditos.classList.add('oculto');
    }

    pantallaJuego.classList.add('oculto');
    pantallaInicio.classList.remove('oculto');

    nivelActual = 0;

    iniciarMusicaMenu();
}