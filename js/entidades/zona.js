import { getHitbox } from "../utils/hitbox.js";

export class Zona {

    constructor(IDpanel,x,y,width,height,tipo,debug){

        this.panel = document.getElementById(IDpanel);
        this.ctx = this.panel.getContext("2d");

        this.posX = x;
        this.posY = y;

        this.width = width;
        this.height = height;

        this.tipo = tipo;
        this.debug = debug;

        this.factorVelocidad = 0.5;

        this.hitboxWidth = this.width - 40;
        this.hitboxHeight = this.height - 40;
        this.offsetX = 20;
        this.offsetY = 20;

        this.imagen = new Image();
        this.imagen.src = this.obtenerRutaImagen(tipo);
    }

    obtenerRutaImagen(tipo){

        if(tipo === "charco")
            return "img/zona_charco.png";

        if(tipo === "lodo")
            return "img/zona_lodo.png";

        if(tipo === "lava")
            return "img/zona_lava.png";

        if(tipo === "nieve")
        return "img/zona_nieve.png";

    }

    dibujar(){

        this.ctx.drawImage(
            this.imagen,
            this.posX,
            this.posY,
            this.width,
            this.height
        );

        if(this.debug){

            const hb = getHitbox(this);

            this.ctx.strokeStyle = "cyan";
            this.ctx.lineWidth = 2;
            this.ctx.strokeRect(
                hb.x,
                hb.y,
                hb.width,
                hb.height
            );
        }
    }

}