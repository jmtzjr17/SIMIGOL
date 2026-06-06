export const nivel4 = {

    fondoSrc: "img/fondo3.png",

    evento: {
    tipo: "digital",
    minifantasmasPorContacto: 8,
    maximoMinifantasmas: 240
    },

    tiempoLimite: 90,

    jugador: {
        x: 0,
        y: 0
    },

    criaturas: [
        {
            tipo: "Fantasma",
            x: 100,
            y: 300,
            velocidad: 3.5
        },
        {
            tipo: "Fantasma",
            x: 380,
            y: 480,
            velocidad: 3.5
        },
        {
            tipo: "Fantasma",
            x: 380,
            y: 40,
            velocidad: 3.5
        },

        {
            tipo: "MiniFantasma",
            x: 420,
            y: 460,
            velocidad: 5
        },

        {
            tipo: "MiniFantasma",
            x: 380,
            y: 30,
            velocidad: 5
        },

        {
            tipo: "Fantasma",
            x: 430,
            y: 60,
            velocidad: 3.5
        },

        {
            tipo: "Fantasma",
            x: 550,
            y: 60,
            velocidad: 3.5
        },

          {
            tipo: "Fantasma",
            x: 550,
            y: 350,
            velocidad: 3.0
        },

        {
            tipo: "Fantasma",
            x: 730,
            y: 50,
            velocidad: 3.0
        },
        {
            tipo: "Fantasma",
            x: 730,
            y: 400,
            velocidad: 3.0
        },
        {
            tipo: "Fantasma",
            x: 810,
            y: 150,
            velocidad: 3.3
        },
        {
            tipo: "Fantasma",
            x: 770,
            y: 410,
            velocidad: 3.3
        },

        
        {
            tipo: "MiniFantasma",
            x: 600,
            y: 410,
            velocidad: 5
        },

        {
            tipo: "MiniFantasma",
            x: 700,
            y: 410,
            velocidad: 5
        },
    ],

    objetivo: {
        x: 1080,
        y: 260,
        width: 55,
        height: 55
    },

    obstaculos: [
        {
            tipo: "muroDigital1",
            x: 220,
            y: 0,
            width: 45,
            height: 210
        },
        {
            tipo: "muroDigital1",
            x: 220,
            y: 390,
            width: 45,
            height: 210
        },
        {
            tipo: "muroDigital1",
            x: 430,
            y: 170,
            width: 45,
            height: 260
        },
        {
            tipo: "muroDigital1",
            x: 640,
            y: 0,
            width: 45,
            height: 230
        },
        {
            tipo: "muroDigital1",
            x: 640,
            y: 370,
            width: 45,
            height: 230
        },
        {
            tipo: "muroDigital1",
            x: 850,
            y: 150,
            width: 45,
            height: 300
        },
        {
             tipo: "invisible",
            x: 1115,
            y: 0,
            width: 50,
            height: 600
        }
    ],

    zonasLentas: [],

    powerUps: []

};