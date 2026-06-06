import { getHitbox } from "../utils/hitbox.js";
import { detectarColision } from "../utils/colisiones.js";
import { AudioManager } from "../utils/audioManager.js";

// ============================================================================
// POWER UP
// ----------------------------------------------------------------------------
// Clase para los powerUps del juego.
// Maneja:
// - Vida.
// - Velocidad.
// - Inmunidad.
// - Respawn opcional.
// - Sonido al reaparecer.
// ============================================================================

export class PowerUp {

    constructor(
        IDpanel,
        x,
        y,
        tipo = "vida",
        valor = 25,
        duracion = 5000,
        respawn = false,
        tiempoRespawn = 300,
        debug = false
    ) {
        this.panel = document.getElementById(IDpanel);
        this.ctx = this.panel.getContext("2d");

        this.posX = x;
        this.posY = y;

        this.width = 42;
        this.height = 42;

        this.tipo = tipo;

        // Evita errores NaN si el valor viene vacío o incorrecto.
        if (valor === undefined || valor === null || isNaN(valor)) {
            if (tipo === "vida") this.valor = 25;
            else if (tipo === "velocidad") this.valor = 1.6;
            else this.valor = 0;
        } else {
            this.valor = valor;
        }

        this.duracion = duracion || 5000;
        this.debug = debug;

        // Configuración de respawn.
        this.respawn = respawn;
        this.tiempoRespawn = tiempoRespawn;
        this.contadorRespawn = 0;

        this.recogido = false;
        this.tic = 0;

        this.hitboxWidth = 32;
        this.hitboxHeight = 32;
        this.offsetX = 5;
        this.offsetY = 5;
    }

    avanzar(obstaculos = [], criaturas = []) {
        this.tic++;

        if (this.recogido && this.respawn) {
            this.contadorRespawn++;

            if (this.contadorRespawn >= this.tiempoRespawn) {
                this.reaparecer(obstaculos, criaturas);
            }
        }
    }

    reaparecer(obstaculos, criaturas) {
        const posicion = this.buscarPosicionLibre(obstaculos, criaturas);

        if (posicion) {
            this.posX = posicion.x;
            this.posY = posicion.y;
            this.recogido = false;
            this.contadorRespawn = 0;

            // Sonido cuando el powerUp vuelve a aparecer.
            AudioManager.reproducir("item_respawn", 0.75);
        }
    }

    buscarPosicionLibre(obstaculos, criaturas) {
        const margen = 40;

        // Solo los cactus se toman como entidad fija extra,
        // porque son peligros fijos que no se mueven.
        const cactus = criaturas.filter(criatura => {
            return (
                criatura.constructor.name === "PeligroFijo" &&
                criatura.subtipo === "cactus"
            );
        });

        const bloqueos = [...obstaculos, ...cactus];

        for (let intento = 0; intento < 80; intento++) {

            const x = Math.floor(
                Math.random() * (this.panel.width - this.width - margen * 2)
            ) + margen;

            const y = Math.floor(
                Math.random() * (this.panel.height - this.height - margen * 2)
            ) + margen;

            const powerTemporal = {
                posX: x,
                posY: y,
                width: this.width,
                height: this.height,
                hitboxWidth: this.hitboxWidth,
                hitboxHeight: this.hitboxHeight,
                offsetX: this.offsetX,
                offsetY: this.offsetY
            };

            let ocupado = false;

            for (let bloqueo of bloqueos) {
                if (detectarColision(powerTemporal, bloqueo)) {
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

    dibujar() {
        if (this.recogido) return;

        const ctx = this.ctx;
        const flotacion = Math.sin(this.tic / 18) * 5;
        const centroX = this.posX + this.width / 2;
        const centroY = this.posY + this.height / 2 + flotacion;

        ctx.save();

        const config = this.obtenerConfigVisual();

        const brillo = ctx.createRadialGradient(
            centroX,
            centroY,
            5,
            centroX,
            centroY,
            45
        );

        brillo.addColorStop(0, config.brilloCentro);
        brillo.addColorStop(1, config.brilloExterior);

        ctx.fillStyle = brillo;
        ctx.beginPath();
        ctx.arc(centroX, centroY, 45, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = config.color;
        ctx.beginPath();
        ctx.arc(centroX, centroY, 18, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "white";
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.fillStyle = "white";
        ctx.font = "bold 23px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(config.simbolo, centroX, centroY + 1);

        ctx.restore();

        if (this.debug) {
            const hb = getHitbox(this);
            ctx.strokeStyle = config.debugColor;
            ctx.lineWidth = 2;
            ctx.strokeRect(hb.x, hb.y, hb.width, hb.height);
        }
    }

    obtenerConfigVisual() {
        if (this.tipo === "vida") {
            return {
                color: "#dc2626",
                simbolo: "+",
                brilloCentro: "rgba(255,80,80,0.55)",
                brilloExterior: "rgba(255,80,80,0)",
                debugColor: "lime"
            };
        }

        if (this.tipo === "velocidad") {
            return {
                color: "#2563eb",
                simbolo: "⚡",
                brilloCentro: "rgba(70,140,255,0.55)",
                brilloExterior: "rgba(70,140,255,0)",
                debugColor: "cyan"
            };
        }

        if (this.tipo === "inmunidad") {
            return {
                color: "#7c3aed",
                simbolo: "★",
                brilloCentro: "rgba(170,90,255,0.55)",
                brilloExterior: "rgba(170,90,255,0)",
                debugColor: "violet"
            };
        }

        return {
            color: "#f5c400",
            simbolo: "?",
            brilloCentro: "rgba(255,220,80,0.55)",
            brilloExterior: "rgba(255,220,80,0)",
            debugColor: "yellow"
        };
    }

    aplicar(jugador) {
        if (this.recogido) return;

        if (this.tipo === "vida") {
            jugador.vida += this.valor;

            if (jugador.vida > jugador.vidaMaxima) {
                jugador.vida = jugador.vidaMaxima;
            }

            jugador.activarPowerVida();
        }

        if (this.tipo === "velocidad") {
            jugador.activarPowerVelocidad(this.valor, this.duracion);
        }

        if (this.tipo === "inmunidad") {
            jugador.activarPowerInmunidad(this.duracion);
        }

        this.recogido = true;
        this.contadorRespawn = 0;
    }
}