export class Fondo {
    constructor(IDpanel,rutaImagen){
        //Obtener canva
        this.panel = document.getElementById(IDpanel);

        this.ctx = this.panel.getContext("2d");

        this.imagen = new Image();
        this.imagen.src = rutaImagen;
    }

     dibujar(){

        this.ctx.drawImage(
            this.imagen,
            0,
            0,
            this.panel.width,
            this.panel.height
        );
    }
}
