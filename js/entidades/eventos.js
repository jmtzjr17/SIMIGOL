import { detectarColision } from "../utils/colisiones.js";
import { MiniFantasma } from "./minifantasma.js";
import { AudioManager } from "../utils/audioManager.js";

// ============================================================================
// EVENTOS
// ----------------------------------------------------------------------------
// Clase encargada de manejar los eventos especiales de cada nivel.
//
// Tipos de evento actuales:
// - "arena": remolinos y tormenta de arena.
// - "volcan": erupciones volcánicas.
// - "nieve": nieve, ventisca y zonas de congelamiento.
// - "digital": fantasmas que generan minifantasmas.
// - "tormentaFinal": oscuridad, lluvia, rayos, viento y luces de fogatas.
//
// También permite activar el evento de fantasmas infectados en otros niveles
// usando:
// fantasmasInfectados: true
// ============================================================================

export class Eventos {

    constructor(IDpanel, config, debug = false) {

        this.panel = document.getElementById(IDpanel);
        this.ctx = this.panel.getContext("2d");

        // Permite recibir solo texto: "arena", "volcan", etc.
        // O recibir un objeto completo con configuración.
        if (typeof config === "string") {
            this.tipo = config;
            this.config = {};
        } else {
            this.tipo = config.tipo || "normal";
            this.config = config;
        }

        this.debug = debug;
        this.tic = 0;

        // ======================================================
        // CONFIGURACIÓN EVENTO ARENA
        // ======================================================

        this.frecuenciaRemolino = this.config.frecuenciaRemolino ?? 0.008;
        this.danioRemolino = this.config.danioRemolino ?? 2;
        this.duracionRemolino = this.config.duracionRemolino ?? 240;

        this.frecuenciaTormentaArena = this.config.frecuenciaTormenta ?? 0.0025;
        this.duracionTormentaArena = this.config.duracionTormenta ?? 320;
        this.tiempoAvisoTormentaArenaConfig = this.config.tiempoAvisoTormenta ?? 150;

        this.particulasArena = [];
        this.remolinos = [];

        this.tormentaArenaActiva = false;
        this.tormentaArenaAviso = false;
        this.tiempoTormentaArena = 0;
        this.tiempoAvisoTormentaArena = 0;
        this.intensidadTormentaArena = 0;

        // Evita que el audio de advertencia se repita en cada frame.
        this.sonidoAdvertenciaReproducido = false;

        // ======================================================
        // CONFIGURACIÓN EVENTO VOLCÁN
        // ======================================================

        this.frecuenciaErupcion = this.config.frecuenciaErupcion ?? 0.01;
        this.tiempoAvisoErupcion = this.config.tiempoAviso ?? 70;
        this.tiempoGrietasErupcion = this.config.tiempoGrietas ?? 35;
        this.tiempoExplosionErupcion = this.config.tiempoErupcion ?? 45;
        this.radioExplosionErupcion = this.config.radioExplosion ?? 110;
        this.danioErupcion = this.config.danioPorTick ?? 4;
        this.erupciones = [];

        // ======================================================
        // CONFIGURACIÓN EVENTO NIEVE
        // ======================================================

        this.densidadNieve = this.config.densidadNieve ?? 140;
        this.velocidadNieve = this.config.velocidadNieve ?? 2;

        this.frecuenciaVentisca = this.config.frecuenciaVentisca ?? 0.002;
        this.duracionVentisca = this.config.duracionVentisca ?? 250;

        this.intensidadVentisca = 0;
        this.ventiscaActiva = false;
        this.tiempoVentisca = 0;

        this.frecuenciaCongelamiento = this.config.frecuenciaCongelamiento ?? 0.006;
        this.duracionCongelamiento = this.config.duracionCongelamiento ?? 180;
        this.tiempoAvisoCongelamiento = this.config.tiempoAvisoCongelamiento ?? 60;
        this.danioCongelamiento = this.config.danioCongelamiento ?? 2;

        this.zonasCongeladas = [];
        this.copos = [];

        // ======================================================
        // CONFIGURACIÓN EVENTO DIGITAL / FANTASMAS INFECTADOS
        // ======================================================

        this.fantasmasInfectadosSet = new Set();

        // El evento de infección funciona automáticamente en digital.
        // También puede activarse en otro evento con:
        // fantasmasInfectados: true
        this.eventoFantasmasInfectados =
            this.tipo === "digital" ||
            this.config.fantasmasInfectados === true;

        this.minifantasmasPorContacto =
            this.config.minifantasmasPorContacto ?? 2;

        this.maximoMinifantasmas =
            this.config.maximoMinifantasmas ?? 30;

        // ======================================================
        // CONFIGURACIÓN TORMENTA FINAL
        // ======================================================

        this.radioVision = this.config.radioVision ?? 135;
        this.radioFogata = this.config.radioFogata ?? 190;

        this.frecuenciaRayos = this.config.frecuenciaRayos ?? 0.006;
        this.tiempoAvisoRayo = this.config.tiempoAvisoRayo ?? 80;
        this.tiempoImpactoRayo = this.config.tiempoImpactoRayo ?? 28;
        this.danioRayo = this.config.danioRayo ?? 25;

        this.frecuenciaViento = this.config.frecuenciaViento ?? 0.004;
        this.duracionViento = this.config.duracionViento ?? 220;
        this.reduccionVelocidad = this.config.reduccionVelocidad ?? 0.45;
        this.empujeViento = this.config.empujeViento ?? 0.8;

        this.densidadLluvia = this.config.densidadLluvia ?? 75;

        this.rayosTormenta = [];
        this.gotas = [];

        this.vientoActivo = false;
        this.tiempoViento = 0;
        this.intensidadViento = 0;

        // ======================================================
        // CREACIÓN INICIAL DE PARTÍCULAS
        // ======================================================

        this.crearParticulasArena();
        this.crearCopos();
        this.crearGotas();
    }

    // ============================================================================
    // CONTROL GENERAL
    // ----------------------------------------------------------------------------
    // avanzar() actualiza lógica.
    // dibujar() dibuja efectos visuales.
    // ============================================================================

    avanzar(jugador, criaturas, obstaculos) {

        this.tic++;

        if (this.tipo === "normal") return;

        if (this.tipo === "arena") {
            this.avanzarArena(jugador, obstaculos);
        }

        if (this.tipo === "volcan") {
            this.avanzarVolcan(jugador, obstaculos);
        }

        if (this.tipo === "nieve") {
            this.avanzarNieve(jugador, obstaculos);
        }

        if (this.tipo === "tormentaFinal") {
            this.avanzarTormentaFinal(jugador, obstaculos);
        }
    }

    dibujar(jugador, criaturas = []) {

        if (this.tipo === "normal") return;

        if (this.tipo === "arena") {
            this.dibujarArena();
        }

        if (this.tipo === "volcan") {
            this.dibujarVolcan();
        }

        if (this.tipo === "nieve") {
            this.dibujarNieve();
        }

        if (this.tipo === "digital") {
            this.dibujarDigital();
        }

        if (this.tipo === "tormentaFinal") {

            // Primero se dibuja la oscuridad con huecos de luz.
            this.dibujarOscuridadFinal(jugador, criaturas);

            // Luego los efectos que deben verse encima de la oscuridad.
            this.dibujarRayosTormenta();
            this.dibujarLluvia();
            this.dibujarViento();
        }
    }

    // ============================================================================
    // UTILIDADES DE POSICIÓN
    // ============================================================================

    buscarPosicionLibre(width, height, obstaculos = [], margen = 60) {

        for (let intento = 0; intento < 80; intento++) {

            const x = margen + Math.random() * (
                this.panel.width - width - margen * 2
            );

            const y = margen + Math.random() * (
                this.panel.height - height - margen * 2
            );

            const zonaTemporal = {
                posX: x,
                posY: y,
                width: width,
                height: height,
                hitboxWidth: width,
                hitboxHeight: height,
                offsetX: 0,
                offsetY: 0
            };

            let ocupado = false;

            for (const obs of obstaculos) {
                if (detectarColision(zonaTemporal, obs)) {
                    ocupado = true;
                    break;
                }
            }

            if (!ocupado) {
                return { x, y };
            }
        }

        return null;
    }

    buscarPosicionLibreCercaDe(
        xBase,
        yBase,
        width,
        height,
        obstaculos = [],
        radio = 120
    ) {
        for (let intento = 0; intento < 60; intento++) {

            const angulo = Math.random() * Math.PI * 2;
            const distancia = 35 + Math.random() * radio;

            const x = xBase + Math.cos(angulo) * distancia;
            const y = yBase + Math.sin(angulo) * distancia;

            if (
                x < 0 ||
                y < 0 ||
                x + width > this.panel.width ||
                y + height > this.panel.height
            ) {
                continue;
            }

            const zonaTemporal = {
                posX: x,
                posY: y,
                width: width,
                height: height,
                hitboxWidth: width,
                hitboxHeight: height,
                offsetX: 0,
                offsetY: 0
            };

            let ocupado = false;

            for (const obs of obstaculos) {
                if (detectarColision(zonaTemporal, obs)) {
                    ocupado = true;
                    break;
                }
            }

            if (!ocupado) {
                return { x, y };
            }
        }

        return null;
    }

    // ============================================================================
    // EVENTO DIGITAL / FANTASMAS INFECTADOS
    // ----------------------------------------------------------------------------
    // Cuando el jugador toca un Fantasma, ese fantasma puede generar minifantasmas.
    // Sirve para nivel 4 y también para nivel 5 si se activa:
    // fantasmasInfectados: true
    // ============================================================================

    procesarColisionCriatura(jugador, criatura, criaturas, obstaculos = []) {

        if (!this.eventoFantasmasInfectados) return;

        if (criatura.constructor.name !== "Fantasma") return;

        if (this.fantasmasInfectadosSet.has(criatura)) return;

        const totalMiniFantasmas = criaturas.filter(c => {
            return c.constructor.name === "MiniFantasma";
        }).length;

        if (totalMiniFantasmas >= this.maximoMinifantasmas) return;

        this.fantasmasInfectadosSet.add(criatura);

        for (let i = 0; i < this.minifantasmasPorContacto; i++) {

            const totalActual = criaturas.filter(c => {
                return c.constructor.name === "MiniFantasma";
            }).length;

            if (totalActual >= this.maximoMinifantasmas) {
                break;
            }

            const posicion = this.buscarPosicionLibreCercaDe(
                criatura.posX,
                criatura.posY,
                55,
                55,
                obstaculos,
                120
            );

            if (!posicion) continue;

            criaturas.push(
                new MiniFantasma(
                    "panel",
                    posicion.x,
                    posicion.y,
                    3,
                    this.debug
                )
            );
        }
    }

    dibujarDigital() {

        const ctx = this.ctx;

        ctx.save();

        ctx.globalAlpha = 0.25;
        ctx.strokeStyle = "#00ffff";
        ctx.lineWidth = 1;

        const separacion = 40;
        const offset = this.tic % separacion;

        for (let x = -offset; x < this.panel.width; x += separacion) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, this.panel.height);
            ctx.stroke();
        }

        for (let y = -offset; y < this.panel.height; y += separacion) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(this.panel.width, y);
            ctx.stroke();
        }

        ctx.globalAlpha = 1;

        if (Math.random() < 0.05) {
            ctx.fillStyle = "rgba(0,255,255,0.08)";
            ctx.fillRect(0, 0, this.panel.width, this.panel.height);
        }

        ctx.restore();
    }

    // ============================================================================
    // EVENTO ARENA
    // ----------------------------------------------------------------------------
    // Nivel 1:
    // - Remolinos que inmovilizan y dañan.
    // - Tormenta de arena con aviso visual y sonido de advertencia.
    // ============================================================================

    crearParticulasArena() {

        this.particulasArena = [];

        for (let i = 0; i < 160; i++) {
            this.particulasArena.push({
                x: Math.random() * this.panel.width,
                y: Math.random() * this.panel.height,
                velocidadX: 2 + Math.random() * 4,
                velocidadY: -0.5 + Math.random(),
                size: 1 + Math.random() * 3
            });
        }
    }

    avanzarArena(jugador, obstaculos) {

        this.particulasArena.forEach(p => {
            p.x -= p.velocidadX;
            p.y += p.velocidadY;

            if (p.x < -20) {
                p.x = this.panel.width + 20;
                p.y = Math.random() * this.panel.height;
            }
        });

        // Crear remolinos en posiciones libres.
        if (Math.random() < this.frecuenciaRemolino) {

            const posicion = this.buscarPosicionLibre(
                100,
                100,
                obstaculos,
                60
            );

            if (posicion) {
                this.remolinos.push({
                    posX: posicion.x,
                    posY: posicion.y,
                    width: 100,
                    height: 100,
                    hitboxWidth: 72,
                    hitboxHeight: 72,
                    offsetX: 14,
                    offsetY: 14,
                    vida: this.duracionRemolino,
                    angulo: 0
                });
            }
        }

        this.remolinos.forEach(remolino => {
            remolino.vida--;
            remolino.angulo += 0.28;

            if (detectarColision(jugador, remolino)) {
                jugador.recibirDanio(this.danioRemolino);

                jugador.incrUP = 0;
                jugador.incrRIGHT = 0;
                jugador.incrDOWN = 0;
                jugador.incrLEFT = 0;
            }
        });

        this.remolinos = this.remolinos.filter(r => r.vida > 0);

        // Iniciar aviso de tormenta de arena.
        if (
            !this.tormentaArenaActiva &&
            !this.tormentaArenaAviso &&
            Math.random() < this.frecuenciaTormentaArena
        ) {
            this.tormentaArenaAviso = true;
            this.tiempoAvisoTormentaArena = this.tiempoAvisoTormentaArenaConfig;

            // Sonido de advertencia.
            if (!this.sonidoAdvertenciaReproducido) {
                AudioManager.reproducir("advertencia", 0.8);
                this.sonidoAdvertenciaReproducido = true;
            }
        }

        if (this.tormentaArenaAviso) {
            this.tiempoAvisoTormentaArena--;

            if (this.tiempoAvisoTormentaArena <= 0) {
                this.tormentaArenaAviso = false;
                this.tormentaArenaActiva = true;
                this.tiempoTormentaArena = this.duracionTormentaArena;
            }
        }

        if (this.tormentaArenaActiva) {
            this.tiempoTormentaArena--;

            if (this.intensidadTormentaArena < 1) {
                this.intensidadTormentaArena += 0.015;
            }

            if (this.tiempoTormentaArena <= 0) {
                this.tormentaArenaActiva = false;
                this.sonidoAdvertenciaReproducido = false;
            }
        }

        if (!this.tormentaArenaActiva && this.intensidadTormentaArena > 0) {
            this.intensidadTormentaArena -= 0.012;

            if (this.intensidadTormentaArena < 0) {
                this.intensidadTormentaArena = 0;
            }
        }
    }

    dibujarArena() {

        const ctx = this.ctx;

        ctx.save();

        ctx.fillStyle = "rgba(220, 170, 80, 0.55)";

        this.particulasArena.forEach(p => {
            ctx.fillRect(p.x, p.y, p.size * 4, p.size + 1);
        });

        this.remolinos.forEach(remolino => {

            const cx = remolino.posX + remolino.width / 2;
            const cy = remolino.posY + remolino.height / 2;

            ctx.save();

            const aura = ctx.createRadialGradient(
                cx,
                cy,
                5,
                cx,
                cy,
                65
            );

            aura.addColorStop(0, "rgba(255, 210, 100, 0.35)");
            aura.addColorStop(0.5, "rgba(210, 140, 45, 0.28)");
            aura.addColorStop(1, "rgba(80, 45, 10, 0)");

            ctx.fillStyle = aura;
            ctx.beginPath();
            ctx.arc(cx, cy, 70, 0, Math.PI * 2);
            ctx.fill();

            ctx.translate(cx, cy);
            ctx.rotate(remolino.angulo);

            for (let i = 0; i < 8; i++) {
                ctx.strokeStyle = `rgba(235, 180, 70, ${0.95 - i * 0.08})`;
                ctx.lineWidth = 6 - i * 0.35;

                ctx.beginPath();
                ctx.ellipse(
                    0,
                    0,
                    14 + i * 7,
                    6 + i * 4,
                    i * 0.65,
                    0,
                    Math.PI * 2
                );
                ctx.stroke();
            }

            for (let i = 0; i < 5; i++) {
                ctx.strokeStyle = "rgba(255, 225, 130, 0.45)";
                ctx.lineWidth = 2;

                ctx.beginPath();
                ctx.moveTo(-35 + i * 12, -40);
                ctx.lineTo(-10 + i * 12, 35);
                ctx.stroke();
            }

            ctx.fillStyle = "rgba(65, 38, 12, 0.45)";
            ctx.beginPath();
            ctx.arc(0, 0, 14, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();

            if (this.debug) {
                ctx.strokeStyle = "orange";
                ctx.lineWidth = 2;
                ctx.strokeRect(
                    remolino.posX + remolino.offsetX,
                    remolino.posY + remolino.offsetY,
                    remolino.hitboxWidth,
                    remolino.hitboxHeight
                );
            }
        });

        if (this.tormentaArenaAviso) {
            this.dibujarAlertaTormentaArena();
        }

        if (this.intensidadTormentaArena > 0) {
            const intensidad = this.intensidadTormentaArena;

            ctx.fillStyle = `rgba(196, 132, 48, ${0.45 * intensidad})`;
            ctx.fillRect(0, 0, this.panel.width, this.panel.height);

            ctx.fillStyle = `rgba(45, 28, 8, ${0.50 * intensidad})`;
            ctx.fillRect(0, 0, this.panel.width, this.panel.height);

            ctx.strokeStyle = `rgba(240, 190, 90, ${0.55 * intensidad})`;
            ctx.lineWidth = 5;

            for (let i = 0; i < 45; i++) {
                const y = (i * 37 + this.tic * 8) % this.panel.height;
                const x = (i * 91 - this.tic * 18) % this.panel.width;

                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x + 180, y - 18);
                ctx.stroke();
            }

            ctx.fillStyle = `rgba(120, 75, 25, ${0.38 * intensidad})`;
            ctx.fillRect(0, 0, this.panel.width, this.panel.height);
        }

        ctx.restore();
    }

    dibujarAlertaTormentaArena() {

        const ctx = this.ctx;

        const alpha = 0.65 + Math.sin(this.tic / 8) * 0.35;

        const cajaX = this.panel.width / 2 - 270;
        const cajaY = 35;
        const cajaW = 540;
        const cajaH = 58;

        ctx.save();

        ctx.globalAlpha = alpha;

        ctx.fillStyle = "rgba(60, 30, 5, 0.85)";
        ctx.fillRect(cajaX, cajaY, cajaW, cajaH);

        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = 4;
        ctx.strokeRect(cajaX, cajaY, cajaW, cajaH);

        ctx.fillStyle = "rgba(250, 204, 21, 0.22)";
        ctx.fillRect(cajaX, cajaY, cajaW, 10);

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.font = "bold 28px 'Courier New'";
        ctx.lineWidth = 5;
        ctx.strokeStyle = "#1c0f03";
        ctx.strokeText(
            "⚠ TORMENTA DE ARENA ⚠",
            this.panel.width / 2,
            cajaY + cajaH / 2 + 2
        );

        ctx.fillStyle = "#facc15";
        ctx.fillText(
            "⚠ TORMENTA DE ARENA ⚠",
            this.panel.width / 2,
            cajaY + cajaH / 2 + 2
        );

        ctx.restore();
    }

    // ============================================================================
    // EVENTO VOLCÁN
    // ----------------------------------------------------------------------------
    // Nivel 3:
    // - Crea erupciones aleatorias en lugares libres.
    // - Fases: aviso, grietas y erupción.
    // - Reproduce sonido cuando comienza la fase de erupción.
    // ============================================================================

    avanzarVolcan(jugador, obstaculos) {

        if (Math.random() < this.frecuenciaErupcion) {

            const posicion = this.buscarPosicionLibre(
                this.radioExplosionErupcion,
                this.radioExplosionErupcion,
                obstaculos,
                80
            );

            if (posicion) {
                this.erupciones.push({
                    posX: posicion.x,
                    posY: posicion.y,
                    width: this.radioExplosionErupcion,
                    height: this.radioExplosionErupcion,
                    hitboxWidth: this.radioExplosionErupcion,
                    hitboxHeight: this.radioExplosionErupcion,
                    offsetX: 0,
                    offsetY: 0,
                    fase: "aviso",
                    vida: this.tiempoAvisoErupcion,
                    radio: 15,
                    particulas: [],
                    sonidoReproducido: false
                });
            }
        }

        this.erupciones.forEach(e => {

            e.vida--;

            if (e.fase === "aviso") {
                e.radio += 0.9;

                if (e.vida <= 0) {
                    e.fase = "grietas";
                    e.vida = this.tiempoGrietasErupcion;
                    e.radio = this.radioExplosionErupcion * 0.45;
                }
            }

            else if (e.fase === "grietas") {
                e.radio += 1.2;

                if (e.vida <= 0) {
                    e.fase = "erupcion";
                    e.vida = this.tiempoExplosionErupcion;
                    e.radio = this.radioExplosionErupcion;

                    if (!e.sonidoReproducido) {
                        AudioManager.reproducir("sonido_erupcion", 0.85);
                        e.sonidoReproducido = true;
                    }

                    e.particulas = [];

                    for (let i = 0; i < 28; i++) {
                        e.particulas.push({
                            x: e.posX + e.width / 2,
                            y: e.posY + e.height / 2,
                            vx: -4 + Math.random() * 8,
                            vy: -8 - Math.random() * 8,
                            gravedad: 0.35 + Math.random() * 0.25,
                            radio: 3 + Math.random() * 5,
                            vida: 40 + Math.random() * 25
                        });
                    }
                }
            }

            else if (e.fase === "erupcion") {

                e.particulas.forEach(p => {
                    p.x += p.vx;
                    p.y += p.vy;
                    p.vy += p.gravedad;
                    p.vida--;
                });

                e.particulas = e.particulas.filter(p => p.vida > 0);

                if (detectarColision(jugador, e)) {
                    jugador.recibirDanio(this.danioErupcion);
                }
            }
        });

        this.erupciones = this.erupciones.filter(e => e.vida > 0);
    }

    dibujarVolcan() {

        const ctx = this.ctx;

        ctx.save();

        this.erupciones.forEach(e => {

            const cx = e.posX + e.width / 2;
            const cy = e.posY + e.height / 2;

            if (e.fase === "aviso") {
                const pulso = 8 + Math.sin(this.tic / 5) * 6;

                ctx.strokeStyle = "rgba(255, 80, 0, 0.9)";
                ctx.lineWidth = 4;
                ctx.setLineDash([10, 8]);

                ctx.beginPath();
                ctx.arc(cx, cy, e.radio + pulso, 0, Math.PI * 2);
                ctx.stroke();

                ctx.setLineDash([]);

                ctx.fillStyle = "rgba(255, 70, 0, 0.12)";
                ctx.beginPath();
                ctx.arc(cx, cy, e.radio + pulso, 0, Math.PI * 2);
                ctx.fill();
            }

            if (e.fase === "grietas") {
                this.dibujarGrietasVolcanicas(cx, cy, e.radio);
            }

            if (e.fase === "erupcion") {
                this.dibujarColumnaLava(cx, cy, e.radio);
                this.dibujarParticulasLava(e.particulas);

                ctx.fillStyle = "rgba(255, 80, 0, 0.16)";
                ctx.fillRect(0, 0, this.panel.width, this.panel.height);
            }

            if (this.debug) {
                ctx.strokeStyle = "red";
                ctx.lineWidth = 2;
                ctx.strokeRect(
                    e.posX + e.offsetX,
                    e.posY + e.offsetY,
                    e.hitboxWidth,
                    e.hitboxHeight
                );
            }
        });

        ctx.restore();
    }

    dibujarGrietasVolcanicas(cx, cy, radio) {

        const ctx = this.ctx;

        ctx.save();

        ctx.shadowColor = "orange";
        ctx.shadowBlur = 18;

        for (let i = 0; i < 9; i++) {
            const angulo = (Math.PI * 2 / 9) * i + Math.sin(this.tic / 10) * 0.2;
            const largo = radio * (0.45 + Math.random() * 0.55);

            const x2 = cx + Math.cos(angulo) * largo;
            const y2 = cy + Math.sin(angulo) * largo;

            ctx.strokeStyle = "rgba(255, 230, 90, 0.9)";
            ctx.lineWidth = 4;

            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(x2, y2);
            ctx.stroke();

            ctx.strokeStyle = "rgba(255, 60, 0, 0.9)";
            ctx.lineWidth = 8;

            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(
                cx + Math.cos(angulo) * largo * 0.8,
                cy + Math.sin(angulo) * largo * 0.8
            );
            ctx.stroke();
        }

        ctx.restore();
    }

    dibujarColumnaLava(cx, cy, radio) {

        const ctx = this.ctx;

        ctx.save();

        ctx.shadowColor = "orange";
        ctx.shadowBlur = 25;

        const grad = ctx.createRadialGradient(cx, cy, 5, cx, cy, radio);

        grad.addColorStop(0, "rgba(255,255,130,1)");
        grad.addColorStop(0.35, "rgba(255,120,0,0.95)");
        grad.addColorStop(1, "rgba(120,0,0,0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, radio, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(cx - radio * 0.35, cy);
        ctx.bezierCurveTo(
            cx - radio * 0.65,
            cy - radio * 0.9,
            cx - radio * 0.25,
            cy - radio * 1.55,
            cx,
            cy - radio * 1.85
        );
        ctx.bezierCurveTo(
            cx + radio * 0.35,
            cy - radio * 1.45,
            cx + radio * 0.65,
            cy - radio * 0.8,
            cx + radio * 0.35,
            cy
        );
        ctx.closePath();

        const lava = ctx.createLinearGradient(cx, cy - radio * 1.8, cx, cy);

        lava.addColorStop(0, "rgba(255,255,160,0.9)");
        lava.addColorStop(0.4, "rgba(255,100,0,0.95)");
        lava.addColorStop(1, "rgba(100,0,0,0.7)");

        ctx.fillStyle = lava;
        ctx.fill();

        ctx.restore();
    }

    dibujarParticulasLava(particulas) {

        const ctx = this.ctx;

        ctx.save();

        particulas.forEach(p => {
            const alpha = Math.max(0, p.vida / 60);

            ctx.fillStyle = `rgba(255,120,0,${alpha})`;
            ctx.shadowColor = "orange";
            ctx.shadowBlur = 15;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radio, 0, Math.PI * 2);
            ctx.fill();
        });

        ctx.restore();
    }

    // ============================================================================
    // EVENTO NIEVE
    // ----------------------------------------------------------------------------
    // Nivel 2:
    // - Copos de nieve.
    // - Ventisca.
    // - Zonas de congelamiento que avisan antes de activarse.
    // ============================================================================

    crearCopos() {

        this.copos = [];

        for (let i = 0; i < this.densidadNieve; i++) {
            this.copos.push({
                x: Math.random() * this.panel.width,
                y: Math.random() * this.panel.height,
                radio: 1 + Math.random() * 3,
                velocidad: 1 + Math.random() * this.velocidadNieve,
                balanceo: Math.random() * Math.PI * 2
            });
        }
    }

    avanzarNieve(jugador, obstaculos) {

        if (Math.random() < this.frecuenciaCongelamiento) {

            const posicion = this.buscarPosicionLibre(
                120,
                120,
                obstaculos,
                60
            );

            if (posicion) {
                this.zonasCongeladas.push({
                    posX: posicion.x,
                    posY: posicion.y,
                    width: 120,
                    height: 120,
                    hitboxWidth: 90,
                    hitboxHeight: 90,
                    offsetX: 15,
                    offsetY: 15,
                    fase: "aviso",
                    vida: this.tiempoAvisoCongelamiento,
                    rotacion: Math.random() * Math.PI * 2
                });
            }
        }

        this.zonasCongeladas.forEach(zona => {

            zona.vida--;

            if (zona.fase === "aviso" && zona.vida <= 0) {
                zona.fase = "activa";
                zona.vida = this.duracionCongelamiento;
            }

            if (
                zona.fase === "activa" &&
                detectarColision(jugador, zona)
            ) {
                jugador.recibirDanio(this.danioCongelamiento);

                jugador.congelado = 12;

                jugador.incrUP = 0;
                jugador.incrDOWN = 0;
                jugador.incrLEFT = 0;
                jugador.incrRIGHT = 0;
            }
        });

        this.zonasCongeladas = this.zonasCongeladas.filter(zona => zona.vida > 0);

        if (!this.ventiscaActiva && Math.random() < this.frecuenciaVentisca) {
            this.ventiscaActiva = true;
            this.tiempoVentisca = this.duracionVentisca;
        }

        if (this.ventiscaActiva) {
            this.tiempoVentisca--;

            if (this.intensidadVentisca < 1) {
                this.intensidadVentisca += 0.015;
            }

            if (this.tiempoVentisca <= 0) {
                this.ventiscaActiva = false;
            }
        }

        if (!this.ventiscaActiva && this.intensidadVentisca > 0) {
            this.intensidadVentisca -= 0.012;

            if (this.intensidadVentisca < 0) {
                this.intensidadVentisca = 0;
            }
        }

        this.copos.forEach(copo => {

            copo.y += copo.velocidad + this.intensidadVentisca * 4;
            copo.x += Math.sin(this.tic / 30 + copo.balanceo) * 0.6;
            copo.x -= this.intensidadVentisca * 5;

            if (copo.y > this.panel.height + 10) {
                copo.y = -10;
                copo.x = Math.random() * this.panel.width;
            }

            if (copo.x < -20) {
                copo.x = this.panel.width + 20;
            }
        });
    }

    dibujarNieve() {

        const ctx = this.ctx;

        ctx.save();

        ctx.fillStyle = "rgba(220,240,255,0.75)";

        this.copos.forEach(copo => {
            ctx.beginPath();
            ctx.arc(copo.x, copo.y, copo.radio, 0, Math.PI * 2);
            ctx.fill();
        });

        ctx.fillStyle = "rgba(180,220,255,0.12)";
        ctx.fillRect(0, 0, this.panel.width, this.panel.height);

        if (this.intensidadVentisca > 0) {

            const intensidad = this.intensidadVentisca;

            ctx.fillStyle = `rgba(210,235,255,${0.35 * intensidad})`;
            ctx.fillRect(0, 0, this.panel.width, this.panel.height);

            ctx.strokeStyle = `rgba(240,250,255,${0.55 * intensidad})`;
            ctx.lineWidth = 4;

            for (let i = 0; i < 35; i++) {
                const y = (i * 35 + this.tic * 9) % this.panel.height;
                const x = (i * 83 - this.tic * 14) % this.panel.width;

                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x + 160, y - 25);
                ctx.stroke();
            }
        }

        this.zonasCongeladas.forEach(zona => {

            const cx = zona.posX + zona.width / 2;
            const cy = zona.posY + zona.height / 2;

            ctx.save();

            if (zona.fase === "aviso") {

                const pulso = 0.5 + Math.sin(this.tic / 6) * 0.5;

                ctx.globalAlpha = 0.55 + pulso * 0.35;

                ctx.strokeStyle = "rgba(80, 220, 255, 0.9)";
                ctx.lineWidth = 4;
                ctx.setLineDash([10, 8]);

                ctx.beginPath();
                ctx.moveTo(cx, cy - 46);
                ctx.lineTo(cx + 14, cy - 14);
                ctx.lineTo(cx + 46, cy);
                ctx.lineTo(cx + 14, cy + 14);
                ctx.lineTo(cx, cy + 46);
                ctx.lineTo(cx - 14, cy + 14);
                ctx.lineTo(cx - 46, cy);
                ctx.lineTo(cx - 14, cy - 14);
                ctx.closePath();
                ctx.stroke();

                ctx.setLineDash([]);

                ctx.fillStyle = "rgba(120, 230, 255, 0.12)";
                ctx.fill();

                ctx.fillStyle = "rgba(230, 255, 255, 0.9)";
                ctx.font = "bold 34px Arial";
                ctx.textAlign = "center";
                ctx.textBaseline = "middle";
                ctx.fillText("❄", cx, cy);
            }

            if (zona.fase === "activa") {

                const alpha = Math.max(0.25, zona.vida / this.duracionCongelamiento);

                const grad = ctx.createRadialGradient(
                    cx,
                    cy,
                    5,
                    cx,
                    cy,
                    62
                );

                grad.addColorStop(0, `rgba(245,255,255,${0.85 * alpha})`);
                grad.addColorStop(0.45, `rgba(90,210,255,${0.55 * alpha})`);
                grad.addColorStop(1, `rgba(0,80,150,0)`);

                ctx.fillStyle = grad;

                ctx.beginPath();
                ctx.ellipse(cx, cy, 58, 42, 0, 0, Math.PI * 2);
                ctx.fill();

                ctx.strokeStyle = `rgba(230,255,255,${0.9 * alpha})`;
                ctx.lineWidth = 3;

                for (let i = 0; i < 9; i++) {
                    const a = (Math.PI * 2 / 9) * i + zona.rotacion;

                    ctx.beginPath();
                    ctx.moveTo(cx, cy);
                    ctx.lineTo(
                        cx + Math.cos(a) * 52,
                        cy + Math.sin(a) * 36
                    );
                    ctx.stroke();
                }

                ctx.strokeStyle = `rgba(80,190,255,${0.8 * alpha})`;
                ctx.lineWidth = 2;

                ctx.beginPath();
                ctx.ellipse(cx, cy, 48, 34, 0, 0, Math.PI * 2);
                ctx.stroke();
            }

            ctx.restore();

            if (this.debug) {
                ctx.strokeStyle = "cyan";
                ctx.strokeRect(
                    zona.posX + zona.offsetX,
                    zona.posY + zona.offsetY,
                    zona.hitboxWidth,
                    zona.hitboxHeight
                );
            }
        });

        ctx.restore();
    }

    // ============================================================================
    // EVENTO TORMENTA FINAL
    // ----------------------------------------------------------------------------
    // Nivel 5:
    // - Oscuridad total.
    // - Radio de visión del jugador.
    // - Fogatas que iluminan.
    // - Lluvia visible sobre la oscuridad.
    // - Rayos que iluminan el mapa y hacen daño.
    // - Viento que reduce velocidad y empuja si el jugador está quieto.
    // ============================================================================

    crearGotas() {

        this.gotas = [];

        for (let i = 0; i < this.densidadLluvia; i++) {
            this.gotas.push({
                x: Math.random() * this.panel.width,
                y: Math.random() * this.panel.height,
                largo: 8 + Math.random() * 10,
                velocidad: 7 + Math.random() * 7,
                alpha: 0.18 + Math.random() * 0.22
            });
        }
    }

    avanzarLluvia() {

        this.gotas.forEach(gota => {

            gota.y += gota.velocidad;
            gota.x -= 3;

            if (gota.y > this.panel.height) {
                gota.y = -20;
                gota.x = Math.random() * this.panel.width;
            }

            if (gota.x < -20) {
                gota.x = this.panel.width + 20;
            }
        });
    }

    avanzarTormentaFinal(jugador, obstaculos) {

        this.avanzarLluvia();

        // Generación de rayos.
        if (Math.random() < this.frecuenciaRayos) {

            const posicion = this.buscarPosicionLibre(
                120,
                120,
                obstaculos,
                60
            );

            if (posicion) {
                this.rayosTormenta.push({
                    posX: posicion.x,
                    posY: posicion.y,
                    width: 120,
                    height: 120,
                    hitboxWidth: 120,
                    hitboxHeight: 120,
                    offsetX: 0,
                    offsetY: 0,
                    fase: "aviso",
                    vida: this.tiempoAvisoRayo,
                    sonidoReproducido: false
                });
            }
        }

        this.rayosTormenta.forEach(rayo => {

            rayo.vida--;

            if (
                rayo.fase === "aviso" &&
                rayo.vida <= 0
            ) {
                rayo.fase = "impacto";
                rayo.vida = this.tiempoImpactoRayo;

                if (!rayo.sonidoReproducido) {
                    AudioManager.reproducir("sonido_rayo", 0.9);
                    rayo.sonidoReproducido = true;
                }
            }

            if (
                rayo.fase === "impacto" &&
                detectarColision(jugador, rayo)
            ) {
                jugador.recibirDanio(this.danioRayo);
            }
        });

        this.rayosTormenta = this.rayosTormenta.filter(rayo => rayo.vida > 0);

        // Viento fuerte.
        if (
            !this.vientoActivo &&
            Math.random() < this.frecuenciaViento
        ) {
            this.vientoActivo = true;
            this.tiempoViento = this.duracionViento;
        }

        if (this.vientoActivo) {

            this.tiempoViento--;

            if (this.intensidadViento < 1) {
                this.intensidadViento += 0.02;
            }

            jugador.velocidad =
                jugador.velocidadBase *
                this.reduccionVelocidad;

            // Si el jugador está quieto, el viento lo empuja un poco.
            if (
                jugador.incrUP === 0 &&
                jugador.incrDOWN === 0 &&
                jugador.incrLEFT === 0 &&
                jugador.incrRIGHT === 0
            ) {
                jugador.posX -= this.empujeViento;

                if (jugador.posX < 0) {
                    jugador.posX = 0;
                }
            }

            if (this.tiempoViento <= 0) {
                this.vientoActivo = false;
            }
        }

        else {
            jugador.velocidad = jugador.velocidadBase;

            if (this.intensidadViento > 0) {
                this.intensidadViento -= 0.01;

                if (this.intensidadViento < 0) {
                    this.intensidadViento = 0;
                }
            }
        }
    }

    dibujarOscuridadFinal(jugador, criaturas = []) {

        const ctx = this.ctx;

        const hayImpacto = this.rayosTormenta.some(rayo => {
            return rayo.fase === "impacto";
        });

        // Cuando cae un rayo se ilumina el mapa por un instante.
        if (hayImpacto) {
            ctx.save();
            ctx.fillStyle = "rgba(255,255,255,0.32)";
            ctx.fillRect(0, 0, this.panel.width, this.panel.height);
            ctx.restore();
            return;
        }

        // Canvas auxiliar para crear máscara de oscuridad.
        // Esto evita que globalCompositeOperation afecte el canvas principal.
        const mascara = document.createElement("canvas");
        mascara.width = this.panel.width;
        mascara.height = this.panel.height;

        const mctx = mascara.getContext("2d");

        // Capa totalmente negra.
        mctx.fillStyle = "rgba(0,0,0,1)";
        mctx.fillRect(0, 0, mascara.width, mascara.height);

        // Todo lo que se pinte ahora borra oscuridad y crea zonas visibles.
        mctx.globalCompositeOperation = "destination-out";

        // Luz del jugador.
        const jugadorX = Number(jugador.posX);
        const jugadorY = Number(jugador.posY);
        const jugadorW = Number(jugador.width || jugador.ancho || jugador.hitboxWidth || 60);
        const jugadorH = Number(jugador.height || jugador.alto || jugador.hitboxHeight || 60);

        if (
            Number.isFinite(jugadorX) &&
            Number.isFinite(jugadorY) &&
            Number.isFinite(jugadorW) &&
            Number.isFinite(jugadorH)
        ) {
            const cx = jugadorX + jugadorW / 2;
            const cy = jugadorY + jugadorH / 2;

            this.pintarLuzEnMascara(
                mctx,
                cx,
                cy,
                this.radioVision || 150
            );
        }

        // Luz de fogatas.
        criaturas.forEach(criatura => {

            if (!criatura) return;
            if (criatura.constructor.name !== "PeligroFijo") return;

            const subtipo = criatura.subtipo || criatura.tipo || "";

            if (subtipo !== "fogata") return;

            const x = Number(criatura.posX);
            const y = Number(criatura.posY);
            const w = Number(criatura.width || criatura.ancho || criatura.hitboxWidth || 75);
            const h = Number(criatura.height || criatura.alto || criatura.hitboxHeight || 75);

            if (!Number.isFinite(x) || !Number.isFinite(y)) return;

            const cx = x + w / 2;
            const cy = y + h / 2;

            const radio =
                (this.radioFogata || 210) +
                Math.sin(this.tic / 8) * 18;

            this.pintarLuzEnMascara(
                mctx,
                cx,
                cy,
                radio
            );
        });

        ctx.save();
        ctx.drawImage(mascara, 0, 0);
        ctx.restore();

        this.dibujarBrilloFogatas(criaturas);
    }

    pintarLuzEnMascara(mctx, cx, cy, radio) {

        if (
            !Number.isFinite(cx) ||
            !Number.isFinite(cy) ||
            !Number.isFinite(radio) ||
            radio <= 0
        ) {
            return;
        }

        const grad = mctx.createRadialGradient(
            cx,
            cy,
            0,
            cx,
            cy,
            radio
        );

        grad.addColorStop(0, "rgba(255,255,255,1)");
        grad.addColorStop(0.55, "rgba(255,255,255,0.80)");
        grad.addColorStop(0.85, "rgba(255,255,255,0.25)");
        grad.addColorStop(1, "rgba(255,255,255,0)");

        mctx.fillStyle = grad;

        mctx.beginPath();
        mctx.arc(cx, cy, radio, 0, Math.PI * 2);
        mctx.fill();
    }

    dibujarBrilloFogatas(criaturas = []) {

        const ctx = this.ctx;

        criaturas.forEach(criatura => {

            if (!criatura) return;
            if (criatura.constructor.name !== "PeligroFijo") return;

            const subtipo = criatura.subtipo || criatura.tipo || "";

            if (subtipo !== "fogata") return;

            const x = Number(criatura.posX);
            const y = Number(criatura.posY);
            const w = Number(criatura.width || criatura.ancho || criatura.hitboxWidth || 75);
            const h = Number(criatura.height || criatura.alto || criatura.hitboxHeight || 75);

            if (!Number.isFinite(x) || !Number.isFinite(y)) return;

            const cx = x + w / 2;
            const cy = y + h / 2;

            ctx.save();

            const radioBrillo =
                130 + Math.sin(this.tic / 6) * 14;

            const brillo = ctx.createRadialGradient(
                cx,
                cy,
                8,
                cx,
                cy,
                radioBrillo
            );

            brillo.addColorStop(0, "rgba(255,160,30,0.55)");
            brillo.addColorStop(0.4, "rgba(255,90,0,0.22)");
            brillo.addColorStop(0.75, "rgba(255,60,0,0.08)");
            brillo.addColorStop(1, "rgba(255,50,0,0)");

            ctx.fillStyle = brillo;

            ctx.beginPath();
            ctx.arc(cx, cy, radioBrillo, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();
        });
    }

    dibujarRayosTormenta() {

        const ctx = this.ctx;

        this.rayosTormenta.forEach(rayo => {

            const cx = rayo.posX + rayo.width / 2;
            const cy = rayo.posY + rayo.height / 2;

            if (rayo.fase === "aviso") {

                ctx.save();

                ctx.strokeStyle = "rgba(255, 230, 80, 0.9)";
                ctx.lineWidth = 4;
                ctx.setLineDash([10, 8]);

                ctx.beginPath();
                ctx.arc(
                    cx,
                    cy,
                    48 + Math.sin(this.tic / 5) * 6,
                    0,
                    Math.PI * 2
                );
                ctx.stroke();

                ctx.setLineDash([]);

                ctx.fillStyle = "rgba(255, 220, 80, 0.12)";
                ctx.beginPath();
                ctx.arc(cx, cy, 55, 0, Math.PI * 2);
                ctx.fill();

                ctx.restore();
            }

            if (rayo.fase === "impacto") {

                ctx.save();

                ctx.fillStyle = "rgba(255,255,255,0.45)";
                ctx.fillRect(0, 0, this.panel.width, this.panel.height);

                ctx.strokeStyle = "rgba(255,255,220,1)";
                ctx.lineWidth = 7;
                ctx.shadowColor = "white";
                ctx.shadowBlur = 30;

                ctx.beginPath();
                ctx.moveTo(cx, 0);
                ctx.lineTo(cx - 35, cy - 35);
                ctx.lineTo(cx + 20, cy);
                ctx.lineTo(cx - 15, cy + 45);
                ctx.lineTo(cx + 30, cy + 80);
                ctx.stroke();

                ctx.lineWidth = 3;

                ctx.beginPath();
                ctx.moveTo(cx - 35, cy - 35);
                ctx.lineTo(cx - 85, cy - 5);
                ctx.stroke();

                ctx.beginPath();
                ctx.moveTo(cx + 20, cy);
                ctx.lineTo(cx + 75, cy + 25);
                ctx.stroke();

                ctx.beginPath();
                ctx.moveTo(cx - 15, cy + 45);
                ctx.lineTo(cx - 60, cy + 75);
                ctx.stroke();

                ctx.shadowBlur = 0;

                ctx.restore();
            }

            if (this.debug) {
                ctx.save();
                ctx.strokeStyle = "yellow";
                ctx.lineWidth = 2;
                ctx.strokeRect(
                    rayo.posX + rayo.offsetX,
                    rayo.posY + rayo.offsetY,
                    rayo.hitboxWidth,
                    rayo.hitboxHeight
                );
                ctx.restore();
            }
        });
    }

    dibujarLluvia() {

        const ctx = this.ctx;

        ctx.save();

        this.gotas.forEach(gota => {

            ctx.strokeStyle = `rgba(150,200,255,${gota.alpha})`;
            ctx.lineWidth = 1.15;

            ctx.beginPath();
            ctx.moveTo(gota.x, gota.y);
            ctx.lineTo(
                gota.x - 4,
                gota.y + gota.largo
            );
            ctx.stroke();
        });

        ctx.restore();
    }

    dibujarViento() {

        if (this.intensidadViento <= 0) return;

        const ctx = this.ctx;

        ctx.save();

        ctx.strokeStyle =
            `rgba(220,220,220,${this.intensidadViento * 0.5})`;

        ctx.lineWidth = 3;

        for (let i = 0; i < 20; i++) {

            const y =
                (i * 35 + this.tic * 5) %
                this.panel.height;

            const x =
                (i * 70 - this.tic * 8) %
                this.panel.width;

            ctx.beginPath();

            ctx.moveTo(x, y);

            ctx.bezierCurveTo(
                x + 20,
                y - 8,
                x + 50,
                y + 8,
                x + 80,
                y
            );

            ctx.stroke();
        }

        ctx.restore();
    }
}