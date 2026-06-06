import { BolaNieve } from "./bolaNieve.js";

export class GeneradorBolasNieve {

    constructor(IDpanel, frecuencia = 150, velocidad = 4, debug = false) {
        this.panel = document.getElementById(IDpanel);

        this.frecuencia = frecuencia;
        this.velocidad = velocidad;
        this.debug = debug;

        this.tic = 0;
        this.bolas = [];
    }

    avanzar() {
        this.tic++;

        if (this.tic % this.frecuencia === 0) {
            this.crearBola();
        }

        this.bolas.forEach(bola => {
            bola.avanzar();
        });

        this.bolas = this.bolas.filter(bola => bola.activa);
    }

    crearBola() {
        const x = this.panel.width + 40;

        const y = Math.floor(
            Math.random() * (this.panel.height - 90)
        ) + 20;

        this.bolas.push(
            new BolaNieve(
                "panel",
                x,
                y,
                this.velocidad,
                this.debug
            )
        );
    }

    dibujar() {
        this.bolas.forEach(bola => {
            bola.dibujar();
        });
    }
}