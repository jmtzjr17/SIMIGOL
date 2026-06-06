// --- Clase de la pantalla de derrota ---

export class GameOver {
        
    constructor(IDpanel) {

        // Obtiene canvas y su contexto
        this.panel = document.getElementById(IDpanel);
        this.ctx = this.panel.getContext("2d");

        this.tic = 0; // Contador 

        // ---------- Botones ---------------
        this.botonReintentar = {
            x: this.panel.width / 2 - 160,
            y: 350,
            width: 320,
            height: 64,
            texto: "REINTENTAR"
        };

        this.botonMenu = {
            x: this.panel.width / 2 - 160,
            y: 430,
            width: 320,
            height: 64,
            texto: "VOLVER AL MENÚ"
        };
        // -----------------------------------
    }

    // Metodo para detectar click en los botones

    clickEnBoton(mouseX, mouseY, boton) {

        return (
            mouseX >= boton.x &&
            mouseX <= boton.x + boton.width &&
            mouseY >= boton.y &&
            mouseY <= boton.y + boton.height
        );

    }

    // Metodo de dibujo

    dibujar() {
        
        this.tic++; // Aumenta contador

        const ctx = this.ctx; // Contexto

        // Fondo del juego desenfocado
        ctx.save();
        ctx.filter = "blur(1.5px)";
        ctx.drawImage(this.panel, 0, 0);
        ctx.restore();

        // Oscurecer el gameplay
        ctx.fillStyle = "rgba(0, 0, 0, 0.68)";
        ctx.fillRect(0, 0, this.panel.width, this.panel.height);

        // Decoración ligera
        this.dibujarParticulas();

        // Título
        ctx.save();
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.font = "bold 78px 'Courier New'";
        ctx.lineWidth = 9;
        ctx.strokeStyle = "#1a0505";
        ctx.strokeText("PERDISTE", this.panel.width / 2, 135);

        ctx.fillStyle = "#ff3b30";
        ctx.fillText("PERDISTE", this.panel.width / 2, 135);

        // Subtitulo
        ctx.font = "bold 25px 'Courier New'";
        ctx.lineWidth = 5;
        ctx.strokeStyle = "#1a0505";
        ctx.strokeText("Suerte la proxima", this.panel.width / 2, 205);

        ctx.fillStyle = "#fff4d6";
        ctx.fillText("Suerte la proxima", this.panel.width / 2, 205);

        ctx.restore();

        // Cara triste centrada
        this.dibujarCaraTriste(this.panel.width / 2 - 54, 235);

        // Botones
        this.dibujarBoton(this.botonReintentar, "#ef4444", "#991b1b");
        this.dibujarBoton(this.botonMenu, "#f97316", "#9a3412");
    }

    // Metodo de dibujo de los botones

    dibujarBoton(boton, color1, color2) {

        const ctx = this.ctx; // Contexto

        // Estilo y dibujo de los botones 
        const gradiente = ctx.createLinearGradient(
            boton.x,
            boton.y,
            boton.x,
            boton.y + boton.height
        );

        gradiente.addColorStop(0, color1);
        gradiente.addColorStop(1, color2);

        ctx.save();

        ctx.shadowColor = "rgba(0,0,0,0.7)";
        ctx.shadowBlur = 14;
        ctx.shadowOffsetY = 6;

        ctx.fillStyle = gradiente;
        this.rectRedondeado(boton.x, boton.y, boton.width, boton.height, 16);
        ctx.fill();

        ctx.shadowBlur = 0;
        ctx.strokeStyle = "#fff4d6";
        ctx.lineWidth = 4;
        this.rectRedondeado(boton.x, boton.y, boton.width, boton.height, 16);
        ctx.stroke();

        ctx.fillStyle = "#fff4d6";
        ctx.font = "bold 24px 'Courier New'";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(
            boton.texto,
            boton.x + boton.width / 2,
            boton.y + boton.height / 2
        );

        ctx.restore();
    }

    // Metodo para dibujar cara triste estilo pixel

    dibujarCaraTriste(x, y) {

        const ctx = this.ctx; // contexto
        const p = 6; 

        ctx.save();

        // Sombra
        ctx.fillStyle = "rgba(0,0,0,0.45)";
        ctx.fillRect(x + p * 4, y + p * 13, p * 10, p);

        // Cabeza
        ctx.fillStyle = "#f5b37a";
        ctx.fillRect(x + p * 3, y, p * 12, p * 11);

        // Orejas
        ctx.fillRect(x + p * 2, y + p * 4, p, p * 3);
        ctx.fillRect(x + p * 15, y + p * 4, p, p * 3);

        // Pelo gris
        ctx.fillStyle = "#cbd5e1";
        ctx.fillRect(x + p, y + p * 2, p * 3, p * 2);
        ctx.fillRect(x + p * 14, y + p * 2, p * 3, p * 2);
        ctx.fillRect(x + p * 2, y + p, p * 2, p);
        ctx.fillRect(x + p * 14, y + p, p * 2, p);

        // Cejas
        ctx.fillStyle = "#3b1f12";
        ctx.fillRect(x + p * 5, y + p * 3, p * 3, p);
        ctx.fillRect(x + p * 10, y + p * 3, p * 3, p);

        // Ojos
        ctx.fillStyle = "#111827";
        ctx.fillRect(x + p * 6, y + p * 5, p, p);
        ctx.fillRect(x + p * 11, y + p * 5, p, p);

        // Lágrimas
        ctx.fillStyle = "#38bdf8";
        ctx.fillRect(x + p * 6, y + p * 6, p, p * 2);
        ctx.fillRect(x + p * 11, y + p * 6, p, p * 2);

        // Nariz
        ctx.fillStyle = "#d97745";
        ctx.fillRect(x + p * 8, y + p * 5, p * 2, p * 2);

        // Bigote
        ctx.fillStyle = "#f8fafc";
        ctx.fillRect(x + p * 5, y + p * 8, p * 4, p);
        ctx.fillRect(x + p * 10, y + p * 8, p * 4, p);

        // Boca triste
        ctx.fillStyle = "#111827";
        ctx.fillRect(x + p * 7, y + p * 10, p * 4, p);
        ctx.fillRect(x + p * 6, y + p * 9, p, p);
        ctx.fillRect(x + p * 11, y + p * 9, p, p);

        ctx.restore();
    }

    // Dibuja efecto de particulas

    dibujarParticulas() {

        const ctx = this.ctx; // contexto

        ctx.save();

        for (let i = 0; i < 18; i++) {
            const x = (i * 113 + this.tic * 0.4) % this.panel.width;
            const y = 80 + ((i * 71) % 430);
            const r = 2 + Math.sin(this.tic / 20 + i) * 1.5;

            ctx.fillStyle = "rgba(255, 90, 60, 0.45)";
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.restore();
    }

    // Estilos redondos

    rectRedondeado(x, y, width, height, radio) {

        const ctx = this.ctx; // contexto

        ctx.beginPath();
        ctx.moveTo(x + radio, y);
        ctx.lineTo(x + width - radio, y);
        ctx.quadraticCurveTo(x + width, y, x + width, y + radio);
        ctx.lineTo(x + width, y + height - radio);
        ctx.quadraticCurveTo(x + width, y + height, x + width - radio, y + height);
        ctx.lineTo(x + radio, y + height);
        ctx.quadraticCurveTo(x, y + height, x, y + height - radio);
        ctx.lineTo(x, y + radio);
        ctx.quadraticCurveTo(x, y, x + radio, y);
        ctx.closePath();
    }

}