import { getHitbox } from "../utils/hitbox.js";

export class Obstaculo {

    constructor(IDpanel,x,y,width,height,tipo,debug) {

        this.panel = document.getElementById(IDpanel);
        this.ctx = this.panel.getContext("2d");

        this.posX = x;
        this.posY = y;

        this.width = width;
        this.height = height;

        this.tipo = tipo;
        this.debug = debug;

        // Hitbox
        this.hitboxWidth = this.width - 30;
        this.hitboxHeight = this.height - 15;
        this.offsetX = 15;
        this.offsetY = 5;

        // Imagen
        this.imagen = new Image();
        this.imagen.src = this.obtenerRutaImagen(tipo);
    }

    obtenerRutaImagen(tipo) {

        if (tipo === "cono") {
            return "img/obstaculo_cono.png";
        }

        if (tipo === "valla") {
            return "img/obstaculo_valla.png";
        }

        if (tipo === "roca") {
            return "img/obstaculo_roca.png";
        }

        if (tipo === "muro") {
            return "img/obstaculo_muro.png";
        }

        if (tipo === "hielo") {
            return "img/hielo.png";
        }

        if (tipo === "igloo") {
            return "img/igloo.png";
        }

        if (tipo === "muroDigital1") {
            return "img/muro_digital1.png";
        }

        if (tipo === "muroDigital2") {
            return "img/muro_digital2.png";
        }
    }

    dibujar() {

    // Si el obstáculo es invisible, no se dibuja
    if (this.tipo === "invisible") {

        // Solo se muestra la hitbox si DEBUG está activado
        if (this.debug) {
            const hb = getHitbox(this);

            this.ctx.strokeStyle = "rgba(255, 0, 0, 0.7)";
            this.ctx.lineWidth = 2;
            this.ctx.strokeRect(hb.x, hb.y, hb.width, hb.height);
        }

        return;
    }

    const ctx = this.ctx;
   
        ctx.drawImage(
            this.imagen,
            this.posX,
            this.posY,
            this.width,
            this.height
        );
    
    // Debug de hitbox
    if (this.debug) {
        const hb = getHitbox(this);

        ctx.strokeStyle = "orange";
        ctx.lineWidth = 2;
        ctx.strokeRect(hb.x, hb.y, hb.width, hb.height);
    }
}
}