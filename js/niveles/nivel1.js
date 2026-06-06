export const nivel1 = {

    fondoSrc: "img/fondo0.png",
    
    tiempoLimite: 40,

    jugador: {
        x: 0,
        y: 250
    },

    evento: {
    tipo: "arena",
    frecuenciaRemolino: 0.009,
    danioRemolino: 2,
    duracionRemolino: 240,

    frecuenciaTormenta: 0.0025,
    duracionTormenta: 320,
    tiempoAvisoTormenta: 150
    },

    criaturas: [
        {
            tipo: "Serpiente",
            x: 750,
            y: 20,
            width: 32,
            height: 32,
            velocidad: 2,
            largo: 10,
            danio: 25,
            danioMancha: 3,
            duracionMancha: 480,
            separacion: 12
        },

        {
            tipo: "Serpiente",
            x: 1000,
            y: 500,
            width: 32,
            height: 32,
            velocidad: 3,
            largo: 5,
            danio: 12,
            danioMancha: 2,
            duracionMancha: 240,
            separacion: 8
        },

        {
            tipo: "PeligroFijo",
            x: 860,
            y: 240,
            width: 80,
            height: 80,
            subtipo: "cactus",
            danio: 20,
        },

        {
            tipo: "PeligroFijo",
            x: 650,
            y: 140,
            width: 80,
            height: 80,
            subtipo: "cactus",
            danio: 20,
        },

        {
            tipo: "PeligroFijo",
            x: 100,
            y: 350,
            width: 80,
            height: 80,
            subtipo: "cactus",
            danio: 20,
        },

        {
            tipo: "PeligroFijo",
            x: 700,
            y: 410,
            width: 80,
            height: 80,
            subtipo: "cactus",
            danio: 20,
        },

        {
            tipo: "PeligroFijo",
            x: 1050,
            y: 520,
            width: 80,
            height: 80,
            subtipo: "cactus",
            danio: 20,
        },

        {
            tipo: "PeligroFijo",
            x: 505,
            y: 520,
            width: 80,
            height: 80,
            subtipo: "cactus",
            danio: 20,
        },


        {
            tipo: "Aguila",
            x: 510,
            y: 260,
            velocidad: 3,
            rango: 250,
            danio: 15
        }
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
            tipo: "cono",
            x: 400,
            y: 80,
            width: 50,
            height: 60
        },
        {
            tipo: "cono",
            x: 500,
            y: 5,
            width: 50,
            height: 60
        },

        {
            tipo: "cono",
            x: 847,
            y: 475,
            width: 50,
            height: 60
        },

        {
            tipo: "cono",
            x: 1080,
            y: 118,
            width: 50,
            height: 60
        },

        {
            tipo: "cono",
            x: 920,
            y: 113,
            width: 50,
            height: 60
        },

        {
            tipo: "roca",
            x: 160,
            y: 350,
            width: 70,
            height: 60
        },

        {
            tipo: "roca",
            x: 660,
            y: 390,
            width: 70,
            height: 60
        },

        {
            tipo: "roca",
            x: 710,
            y: 120,
            width: 70,
            height: 60
        },

        {
            tipo: "roca",
            x: 920,
            y: 0,
            width: 220,
            height: 150
        },

        {
            tipo: "roca",
            x: 890,
            y: 5,
            width: 70,
            height: 60
        },

        {
            tipo: "roca",
            x: 880,
            y: 220,
            width: 70,
            height: 60
        },

        {
            tipo: "roca",
            x: 925,
            y: 260,
            width: 70,
            height: 60
        },

         {
            tipo: "roca",
            x: 900,
            y: 313,
            width: 70,
            height: 60
        },

        {
            tipo: "roca",
            x: 510,
            y: 130,
            width: 70,
            height: 60
        },

        {
            tipo: "roca",
            x: 610,
            y: 0,
            width: 90,
            height: 80
        },

        {
            tipo: "roca",
            x: 550,
            y: 500,
            width: 70,
            height: 60
        },

        {
            tipo: "roca",
            x: 0,
            y: 500,
            width: 170,
            height: 100
        },

         {
            tipo: "roca",
            x: 0,
            y: 0,
            width: 170,
            height: 100
        },
        
    ],

    zonasLentas: [
        {
            tipo: "lodo",
            x: 200,
            y: 90,
            width: 200,
            height: 100
        },
        {
            tipo: "lodo",
            x: 860,
            y: 360,
            width: 280,
            height: 190
        },

         {
            tipo: "lodo",
            x: 260,
            y: 435,
            width: 180,
            height: 120
        },

        {
            tipo: "lodo",
            x: 400,
            y: 180,
            width: 280,
            height: 220
        }
    ],

    
    powerUps: [
    {
        tipo: "vida",
        x: 330,
        y: 465,
        valor: 20,
        respawn: true,
        tiempoRespawn: 900
    },
    {
        tipo: "velocidad",
        x: 170,
        y: 120,
        valor: 1.2,
        duracion: 3500,
        respawn: true,
        tiempoRespawn: 600
    }
    ],

    generadoresBolasPaja: [

    {
        frecuencia: 240,
        velocidad: 4
    }

    ]
};