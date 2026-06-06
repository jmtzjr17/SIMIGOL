export const nivel3 = {

    fondoSrc: "img/fondo2.png",
    
    tiempoLimite: 50,

    jugador: {
        x: 0,
        y: 250
    },

    evento: {
    tipo: "volcan",
    frecuenciaErupcion: 0.007,
    tiempoAviso: 70,
    tiempoGrietas: 35,
    tiempoErupcion: 50,
    radioExplosion: 85,
    danioPorTick: 6
    },

    criaturas: [
      {
            tipo: "PeligroFijo",
            x: 360,
            y: 495,
            width: 90,
            height: 100,
            subtipo: "lava",
            danio: 25,
        },

        {
            tipo: "PeligroFijo",
            x: 600,
            y: 330,
            width: 90,
            height: 100,
            subtipo: "lava",
            danio: 25,
        },

        {
            tipo: "PeligroFijo",
            x: 550,
            y: 495,
            width: 90,
            height: 100,
            subtipo: "lava",
            danio: 25,
        },

        {
            tipo: "PeligroFijo",
            x: 570,
            y: 100,
            width: 90,
            height: 100,
            subtipo: "lava",
            danio: 25,
        },

        {
            tipo: "PeligroFijo",
            x: 870,
            y: 60,
            width: 90,
            height: 100,
            subtipo: "lava",
            danio: 25,
        },

        {
            tipo: "PeligroFijo",
            x: 1030,
            y: 505,
            width: 90,
            height: 100,
            subtipo: "lava",
            danio: 25,
        },

        {
            tipo: "PeligroFijo",
            x: 380,
            y: 60,
            width: 90,
            height: 100,
            subtipo: "lava",
            danio: 25,
        },

        {
            tipo: "PeligroFijo",
            x: 800,
            y: 270,
            width: 90,
            height: 100,
            subtipo: "lava",
            danio: 25,
        },

        {
            tipo: "PeligroFijo",
            x: 920,
            y: 350,
            width: 90,
            height: 100,
            subtipo: "lava",
            danio: 25,
        },

        {
            tipo: "EscorpionMagma",
            x: 700,
            y: 20,
            velocidad: 4,
            rango: 230,
            danio: 14
        },

        {
            tipo: "EscorpionMagma",
            x: 770,
            y: 530,
            velocidad: 4,
            rango: 230,
            danio: 14
        },

        {
            tipo: "GolemVolcanico",
            x: 960,
            y: 170,
            velocidad: 1.5,
            rango: 270,
            danio: 30
        },

        {
            tipo: "CalaveraIgnea",
            x: 1050,
            y: 500,
            velocidad: 3.5,
            danio: 12
        },

        {
            tipo: "CalaveraIgnea",
            x: 1050,
            y: 5,
            velocidad: 3.5,
            danio: 12
        },

        {
            tipo: "CalaveraIgnea",
            x: 0,
            y: 520,
            velocidad: 3.5,
            danio: 12
        },

        {
            tipo: "CalaveraIgnea",
            x: 0,
            y: 0,
            velocidad: 3,
            danio: 12
        },

    ],

    objetivo: {
        x: 1080,
        y: 250,
        width: 55,
        height: 55
    },

    obstaculos: [
        {
            tipo: "invisible",
            x: 1115,
            y: 0,
            width: 50,
            height: 600
        },

        {
            tipo: "roca",
            x: 5,
            y: 440,
            width: 80,
            height: 50
        },

        {
            tipo: "roca",
            x: 190,
            y: 435,
            width: 80,
            height: 60
        },

        {
            tipo: "roca",
            x: 5,
            y: 430,
            width: 270,
            height: 180
        },

        {
            tipo: "roca",
            x: 180,
            y: 545,
            width: 80,
            height: 60
        },
        
        {
            tipo: "roca",
            x: 430,
            y: 200,
            width: 100,
            height: 80
        },

        {
            tipo: "roca",
            x: 440,
            y: 260,
            width: 100,
            height: 80
        },

        {
            tipo: "roca",
            x: 415,
            y: 325,
            width: 110,
            height: 80
        },

        {
            tipo: "roca",
            x: 205,
            y: 70,
            width: 120,
            height: 90
        },

        {
            tipo: "roca",
            x: 930,
            y: 450,
            width: 120,
            height: 90
        },

        {
            tipo: "roca",
            x: 1000,
            y: 5,
            width: 120,
            height: 90
        },

         {
            tipo: "roca",
            x: 690,
            y: 275,
            width: 120,
            height: 90
        },

        {
            tipo: "roca",
            x: 0,
            y: 0,
            width: 140,
            height: 120
        }
    ],

    zonasLentas: [
        {
            tipo: "lava",
            x: 180,
            y: 200,
            width: 300,
            height: 180
        },

        {
            tipo: "lava",
            x: 630,
            y: 350,
            width: 340,
            height: 200
        },
        {
            tipo: "lava",
            x: 680,
            y: 120,
            width: 210,
            height: 160
        }
    ],

    powerUps: [
        {
            tipo: "vida",
            x: 480,
            y: 550,
            valor: 25,
            respawn: true,
            tiempoRespawn: 600
        },

         {
            tipo: "inmunidad",
            x: 590,
            y: 260,
            duracion: 3000,
            respawn: false
        }
    ]
};