import { getHitbox } from "../utils/hitbox.js";

export class Personaje {
    constructor(IDpanel, x, y, velocidad, debug) {
        this.panel = document.getElementById(IDpanel); 
        this.ctx = this.panel.getContext("2d");

        this.posX = x;
        this.posY = y;

        this.velocidad = velocidad;
        this.velocidadBaseOriginal = velocidad;
        this.velocidadBase = velocidad;

        this.velocidadExtraActiva = false;
        this.inmunidadPowerActiva = false;

        this.timeoutVelocidad = null;
        this.timeoutInmunidad = null;

        this.debug = debug;

        this.vidaMaxima = 100;
        this.vida = 100;

        this.tic = 0;
        this.invulnerable = false;
        this.muerto = false;
        this.golpeado = false;

        this.abajo = [];
        this.derecha = [];
        this.arriba = [];
        this.izquierda = [];

        this.direccion = "abajo";

        for (let i = 0; i < 5; i++) {
            let imgAbajo = new Image();
            imgAbajo.src = `img/abajo${i}.png`;
            this.abajo.push(imgAbajo);

            let imgArriba = new Image();
            imgArriba.src = `img/arriba${i}.png`;
            this.arriba.push(imgArriba);

            let imgDerecha = new Image();
            imgDerecha.src = `img/derecha${i}.png`;
            this.derecha.push(imgDerecha);

            let imgIzquierda = new Image();
            imgIzquierda.src = `img/izquierda${i}.png`;
            this.izquierda.push(imgIzquierda);
        }

        this.imgMuerto = new Image();
        this.imgMuerto.src = "img/muerto.png";

        this.imagenActual = this.abajo[0];

        this.incrUP = 0;
        this.incrRIGHT = 0;
        this.incrDOWN = 0;
        this.incrLEFT = 0;

        this.width = 80;
        this.height = 80;

        this.hitboxWidth = 40;
        this.hitboxHeight = 50;
        this.offsetX = 20;
        this.offsetY = 15;

        // Sonidos
        this.sonidoCorrer = new Audio("sounds/correr.mp3");
        this.sonidoDanio = new Audio("sounds/danio.mp3");
        this.sonidoMorir = new Audio("sounds/morir.mp3");
        this.sonidoPowerUp = new Audio("sounds/powerUp.mp3")
        this.sonidoGanar = new Audio("sounds/ganar.mp3");

        this.musicaVelocidad = new Audio("sounds/power_velocidad.mp3");
        this.musicaInmunidad = new Audio("sounds/power_inmunidad.mp3");

        this.sonidoCorrer.loop = true;
        this.musicaVelocidad.loop = true;
        this.musicaInmunidad.loop = true;

        this.sonidoCorrer.volume = 0.35;
        this.musicaVelocidad.volume = 0.45;
        this.musicaInmunidad.volume = 0.45;
    }

    reproducirSonido(sonido) {
        sonido.currentTime = 0;
        sonido.play().catch(() => {});
    }

    avanzar() {
        if (this.muerto) return;

        this.posX += this.incrRIGHT - this.incrLEFT;
        this.posY += this.incrDOWN - this.incrUP;

        if (this.estaMoviendose()) {
            this.tic++;
        }

        if (this.posX < 0) this.posX = 0;
        if (this.posY < 0) this.posY = 0;

        if (this.posX + this.width > this.panel.width) {
            this.posX = this.panel.width - this.width;
        }

        if (this.posY + this.height > this.panel.height) {
            this.posY = this.panel.height - this.height;
        }
    }

    recibirDanio(n) {
        if (this.muerto) return;
        if (this.invulnerable || this.inmunidadPowerActiva) return;

        this.vida -= n;
        this.golpeado = true;

        this.reproducirSonido(this.sonidoDanio);

        this.invulnerable = true;

        setTimeout(() => {
            this.invulnerable = false;
        },750);

        if (this.vida <= 0) {
            this.vida = 0;
            this.gameOver();
        }
    }

    sprite(ArrImg) {
        let indice = (Math.floor(this.tic / 4) % (ArrImg.length - 1)) + 1;
        return ArrImg[indice];
    }

    estaMoviendose() {
        return (
            this.incrUP !== 0 ||
            this.incrRIGHT !== 0 ||
            this.incrDOWN !== 0 ||
            this.incrLEFT !== 0
        );
    }

    dibujar() {
        if (this.muerto) {
            this.ctx.drawImage(
                this.imgMuerto,
                this.posX,
                this.posY,
                this.width,
                this.height
            );
            return;
        }

        if (this.estaMoviendose()) {
            if (this.direccion === "abajo") this.imagenActual = this.sprite(this.abajo);
            if (this.direccion === "arriba") this.imagenActual = this.sprite(this.arriba);
            if (this.direccion === "derecha") this.imagenActual = this.sprite(this.derecha);
            if (this.direccion === "izquierda") this.imagenActual = this.sprite(this.izquierda);

            if (this.sonidoCorrer.paused) {
                this.sonidoCorrer.play().catch(() => {});
            }
        } else {
            if (this.direccion === "abajo") this.imagenActual = this.abajo[0];
            if (this.direccion === "arriba") this.imagenActual = this.arriba[0];
            if (this.direccion === "derecha") this.imagenActual = this.derecha[0];
            if (this.direccion === "izquierda") this.imagenActual = this.izquierda[0];

            this.sonidoCorrer.pause();
            this.sonidoCorrer.currentTime = 0;
        }

        this.ctx.drawImage(
            this.imagenActual,
            this.posX,
            this.posY,
            this.width,
            this.height
        );

        if (this.debug) {
            const hb = getHitbox(this);
            this.ctx.strokeStyle = "red";
            this.ctx.strokeRect(hb.x, hb.y, hb.width, hb.height);
        }
    }

    teclaPresionada(keyCode) {
        if (this.muerto) return;

        let teclaMovimiento = true;

        this.incrUP = 0;
        this.incrRIGHT = 0;
        this.incrDOWN = 0;
        this.incrLEFT = 0;

        if (keyCode === "ArrowUp" || keyCode === "w") {
            this.direccion = "arriba";
        }
        else if (keyCode === "ArrowRight" || keyCode === "d") {
            this.direccion = "derecha";
        }
        else if (keyCode === "ArrowDown" || keyCode === "s") {
            this.direccion = "abajo";
        }
        else if (keyCode === "ArrowLeft" || keyCode === "a") {
            this.direccion = "izquierda";
        }
        else {
            teclaMovimiento = false;
        }

        if (teclaMovimiento) {
            this.actualizarMovimiento();
        }
    }

    actualizarMovimiento() {
        this.incrUP = 0;
        this.incrRIGHT = 0;
        this.incrDOWN = 0;
        this.incrLEFT = 0;

        if (this.direccion === "arriba") this.incrUP = this.velocidad;
        if (this.direccion === "derecha") this.incrRIGHT = this.velocidad;
        if (this.direccion === "abajo") this.incrDOWN = this.velocidad;
        if (this.direccion === "izquierda") this.incrLEFT = this.velocidad;
    }

    teclaSoltada(keyCode) {
        if (keyCode === "ArrowUp" || keyCode === "w") this.incrUP = 0;
        if (keyCode === "ArrowRight" || keyCode === "d") this.incrRIGHT = 0;
        if (keyCode === "ArrowDown" || keyCode === "s") this.incrDOWN = 0;
        if (keyCode === "ArrowLeft" || keyCode === "a") this.incrLEFT = 0;  
    }

    detenerSonidos() {

        const sonidos = [
            this.sonidoCorrer,
            this.sonidoDanio,
            this.sonidoMorir,
            this.sonidoPowerUp,
            this.sonidoGanar,
            this.musicaVelocidad,
            this.musicaInmunidad
        ];

        sonidos.forEach(sonido => {
            if (!sonido) return;

            sonido.pause();
            sonido.currentTime = 0;
        });

        if (this.timeoutVelocidad) {
            clearTimeout(this.timeoutVelocidad);
            this.timeoutVelocidad = null;
        }

        if (this.timeoutInmunidad) {
            clearTimeout(this.timeoutInmunidad);
            this.timeoutInmunidad = null;
        }

        this.velocidadExtraActiva = false;
        this.inmunidadPowerActiva = false;
        this.velocidadBase = this.velocidadBaseOriginal;
    }

    gameOver() {
        if (this.muerto) return;

        this.muerto = true;

        this.incrUP = 0;
        this.incrRIGHT = 0;
        this.incrDOWN = 0;
        this.incrLEFT = 0;

        this.sonidoCorrer.pause();
        this.sonidoCorrer.currentTime = 0;

        this.musicaVelocidad.pause();
        this.musicaVelocidad.currentTime = 0;

        this.musicaInmunidad.pause();
        this.musicaInmunidad.currentTime = 0;

        this.reproducirSonido(this.sonidoMorir);
    }

    activarPowerVida() {
        this.reproducirSonido(this.sonidoPowerUp);
    }

    activarPowerVelocidad(multiplicador = 1.6, duracion = 5000) {
        this.velocidadExtraActiva = true;

        this.reproducirSonido(this.sonidoPowerUp);

        this.musicaVelocidad.currentTime = 0;
        this.musicaVelocidad.play().catch(() => {});

        if (this.timeoutVelocidad) {
            clearTimeout(this.timeoutVelocidad);
        }

        this.velocidadBase = this.velocidadBaseOriginal * multiplicador;

        this.timeoutVelocidad = setTimeout(() => {
            this.velocidadBase = this.velocidadBaseOriginal;
            this.velocidadExtraActiva = false;

            this.musicaVelocidad.pause();
            this.musicaVelocidad.currentTime = 0;
        }, duracion);
    }

    activarPowerInmunidad(duracion = 5000) {
        this.inmunidadPowerActiva = true;

        this.reproducirSonido(this.sonidoPowerUp);

        this.musicaInmunidad.currentTime = 0;
        this.musicaInmunidad.play().catch(() => {});

        if (this.timeoutInmunidad) {
            clearTimeout(this.timeoutInmunidad);
        }

        this.timeoutInmunidad = setTimeout(() => {
            this.inmunidadPowerActiva = false;

            this.musicaInmunidad.pause();
            this.musicaInmunidad.currentTime = 0;
        }, duracion);
    }

    ganar() {
        this.sonidoCorrer.pause();
        this.sonidoCorrer.currentTime = 0;

        this.musicaVelocidad.pause();
        this.musicaVelocidad.currentTime = 0;

        this.musicaInmunidad.pause();
        this.musicaInmunidad.currentTime = 0;

        this.reproducirSonido(this.sonidoGanar);
    }
}