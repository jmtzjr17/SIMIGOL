// Clase de la pantalla victoria

export class Victoria {

    constructor(IDpanel) {

        // Obtiene canva y su contexto
        this.panel = document.getElementById(IDpanel);
        this.ctx = this.panel.getContext("2d");

        // ----------- Dimensiones y posicion --------------------
        this.width = 620;
        this.height = 390;

        this.posX = (this.panel.width / 2) - (this.width / 2);
        this.posY = (this.panel.height / 2) - (this.height / 2);
        // -------------------------------------------------------

        this.tic = 0; // Contador
        this.juegoCompletado = false; // Estado del juego

        // ----- Botones -------------

        this.botonSiguiente = {
            x: this.posX + 160,
            y: this.posY + 215,
            width: 300,
            height: 62,
            texto: "SIGUIENTE NIVEL"
        };

        this.botonMenu = {
            x: this.posX + 160,
            y: this.posY + 295,
            width: 300,
            height: 62,
            texto: "VOLVER AL MENÚ"
        };
        // ---------------------------
    }

    /* Metodo al pasar el juego; cambia el contenido del boton.

        // Si paso todos los niveles muestra "Ver Creditos"
        // Si aun no completa el juego muestra "Siguiente Nivel"
    
    */

    setJuegoCompletado(valor) {

        this.juegoCompletado = valor; // Estado

        // SI el juego esta completado muestra:
        if (valor) {
            this.botonSiguiente.texto = "VER CRÉDITOS";

            // Centrar el único botón cuando se completa el juego
            this.botonSiguiente.x = this.posX + 160;
            this.botonSiguiente.y = this.posY + 255;
        
        // SI NO muestra:
        } else {
            this.botonSiguiente.texto = "SIGUIENTE NIVEL";
            this.botonSiguiente.x = this.posX + 160;
            this.botonSiguiente.y = this.posY + 215;
        }
    }

    // Metodo de estilos y dibujo de los botones

    dibujarBoton(boton, color1, color2) {

        const ctx = this.ctx; // Contexto

        const gradiente = ctx.createLinearGradient(
            boton.x,
            boton.y,
            boton.x,
            boton.y + boton.height
        );

        gradiente.addColorStop(0, color1);
        gradiente.addColorStop(1, color2);

        ctx.save();

        ctx.shadowColor = "rgba(0,0,0,0.55)";
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = 5;

        ctx.fillStyle = gradiente;
        this.rectRedondeado(boton.x, boton.y, boton.width, boton.height, 16);
        ctx.fill();

        ctx.shadowBlur = 0;
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 3;
        this.rectRedondeado(boton.x, boton.y, boton.width, boton.height, 16);
        ctx.stroke();

        ctx.fillStyle = "white";
        ctx.font = "bold 22px 'Courier New'";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(
            boton.texto,
            boton.x + boton.width / 2,
            boton.y + boton.height / 2
        );

        ctx.restore();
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

    // Metodo para dibujar la pantalla victoria

    dibujar() {

        this.tic++; // Aumenta contador

        const ctx = this.ctx; // contexto

        // ---------------------------- Estilos y dibujos -----------------------------------------

        ctx.save();
        ctx.filter = "blur(1.5px)";
        ctx.drawImage(this.panel, 0, 0);
        ctx.restore();

        ctx.fillStyle = "rgba(7, 24, 46, 0.65)";
        ctx.fillRect(0, 0, this.panel.width, this.panel.height);

        this.dibujarBrillos();

        ctx.save();

        ctx.shadowColor = "rgba(0,0,0,0.7)";
        ctx.shadowBlur = 25;
        ctx.shadowOffsetY = 8;

        const gradientePanel = ctx.createLinearGradient(
            this.posX,
            this.posY,
            this.posX,
            this.posY + this.height
        );

        gradientePanel.addColorStop(0, "#48d7ff");
        gradientePanel.addColorStop(1, "#1677c9");

        ctx.fillStyle = gradientePanel;
        this.rectRedondeado(this.posX, this.posY, this.width, this.height, 28);
        ctx.fill();

        ctx.shadowBlur = 0;
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 5;
        this.rectRedondeado(this.posX, this.posY, this.width, this.height, 28);
        ctx.stroke();

        ctx.restore();

        ctx.save();
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        const titulo = this.juegoCompletado ? "¡FELICIDADES!" : "¡GANASTE!";
        const subtitulo = this.juegoCompletado ? "Has completado el juego" : "Nivel completado";

        ctx.font = "bold 64px 'Courier New'";
        ctx.lineWidth = 8;
        ctx.strokeStyle = "#102b4d";
        ctx.strokeText(titulo, this.panel.width / 2, this.posY + 95);

        ctx.fillStyle = "#ffcf3a";
        ctx.fillText(titulo, this.panel.width / 2, this.posY + 95);

        ctx.font = "bold 24px 'Courier New'";
        ctx.fillStyle = "white";
        ctx.fillText(subtitulo, this.panel.width / 2, this.posY + 155);

        ctx.restore();

        this.dibujarBoton(this.botonSiguiente, "#22c55e", "#15803d");

        // Solo mostrar botón menú si NO es el final del juego
        if (!this.juegoCompletado) {
            this.dibujarBoton(this.botonMenu, "#f97316", "#c2410c");
        }
        // -------------------------------------------------------------------------------------------
    }

    // Metodo para dibujar brillos

    dibujarBrillos() {

        const ctx = this.ctx; // Contexto

        ctx.save();

        for (let i = 0; i < 18; i++) {
            const x = (i * 137 + this.tic * 0.6) % this.panel.width;
            const y = 70 + ((i * 83) % 420);
            const r = 3 + Math.sin(this.tic / 15 + i) * 2;

            ctx.fillStyle = "rgba(255,255,180,0.8)";
            ctx.beginPath();
            ctx.moveTo(x, y - r * 2);
            ctx.lineTo(x + r, y);
            ctx.lineTo(x, y + r * 2);
            ctx.lineTo(x - r, y);
            ctx.closePath();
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