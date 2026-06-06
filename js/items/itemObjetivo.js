import { getHitbox } from "../utils/hitbox.js";

export class ItemObjetivo {

    constructor(IDpanel, x, y, rutaImagen, debug = false) {

        // Canvas
        this.panel = document.getElementById(IDpanel);
        this.ctx = this.panel.getContext("2d");

        // Posición base del ítem
        this.posX = x;
        this.posY = y;

        // Tamaño del balón de oro
        this.width = 55;
        this.height = 55;

        // Imagen
        this.imagen = new Image();
        this.imagen.src = rutaImagen;

        // Animación
        this.tic = 0;

        // Debug
        this.debug = debug;

        // Estado
        this.recogido = false;

        // Hitbox
        this.hitboxWidth = 40;
        this.hitboxHeight = 40;
        this.offsetX = 7;
        this.offsetY = 7;
    }

    avanzar() {
        this.tic++;
    }

    dibujar() {

        if (this.recogido) return;

        const ctx = this.ctx;

        // Movimiento flotante
        const flotacion = Math.sin(this.tic / 20) * 8;

        // Centro del ítem
        const centroX = this.posX + this.width / 2;
        const centroY = this.posY + this.height / 2 + flotacion;

        // Brillo pulsante
        const brillo = 0.25 + Math.sin(this.tic / 15) * 0.12;
        const radioAura = 45 + Math.sin(this.tic / 18) * 8;

        ctx.save();

        // Aura dorada suave
        const gradiente = ctx.createRadialGradient(
            centroX,
            centroY,
            5,
            centroX,
            centroY,
            radioAura
        );

        gradiente.addColorStop(0, `rgba(255, 220, 80, ${brillo + 0.25})`);
        gradiente.addColorStop(0.5, `rgba(255, 190, 40, ${brillo})`);
        gradiente.addColorStop(1, "rgba(255, 190, 40, 0)");

        ctx.fillStyle = gradiente;
        ctx.beginPath();
        ctx.arc(centroX, centroY, radioAura, 0, Math.PI * 2);
        ctx.fill();

        // Partículas pequeñas alrededor
        for (let i = 0; i < 8; i++) {
            const angulo = (Math.PI * 2 / 8) * i + this.tic / 35;
            const distancia = 38 + Math.sin(this.tic / 15 + i) * 5;

            const px = centroX + Math.cos(angulo) * distancia;
            const py = centroY + Math.sin(angulo) * distancia;

            ctx.beginPath();
            ctx.arc(px, py, 2, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(255, 240, 160, 0.8)";
            ctx.fill();
        }

        // Sombra debajo del balón
        ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
        ctx.beginPath();
        ctx.ellipse(
            centroX,
            this.posY + this.height + 10,
            22,
            7,
            0,
            0,
            Math.PI * 2
        );
        ctx.fill();

        // Dibujar imagen del balón
        ctx.drawImage(
            this.imagen,
            this.posX,
            this.posY + flotacion,
            this.width,
            this.height
        );

        ctx.restore();

        // Dibujar hitbox si DEBUG está activo
        if (this.debug) {
            const hb = getHitbox({
                posX: this.posX,
                posY: this.posY + flotacion,
                width: this.width,
                height: this.height,
                hitboxWidth: this.hitboxWidth,
                hitboxHeight: this.hitboxHeight,
                offsetX: this.offsetX,
                offsetY: this.offsetY
            });

            ctx.strokeStyle = "yellow";
            ctx.strokeRect(hb.x, hb.y, hb.width, hb.height);
        }
    }

    obtenerHitbox() {

        const flotacion = Math.sin(this.tic / 20) * 8;

        return {
            x: this.posX + this.offsetX,
            y: this.posY + flotacion + this.offsetY,
            width: this.hitboxWidth,
            height: this.hitboxHeight
        };
    }

    colisionaCon(jugador) {

        if (this.recogido) return false;

        const hbItem = this.obtenerHitbox();

        const hbJugador = getHitbox(jugador);

        return (
            hbJugador.x < hbItem.x + hbItem.width &&
            hbJugador.x + hbJugador.width > hbItem.x &&
            hbJugador.y < hbItem.y + hbItem.height &&
            hbJugador.y + hbJugador.height > hbItem.y
        );
    }

    recoger() {
        this.recogido = true;
    }
}