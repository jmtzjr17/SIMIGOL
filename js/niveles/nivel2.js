export const nivel2 = {

    fondoSrc: "img/fondo1.png",

    evento: {
    tipo: "nieve",

    densidadNieve: 1500,
    velocidadNieve: 2.5,

    frecuenciaVentisca: 0.0025,
    duracionVentisca: 260,

    frecuenciaCongelamiento: 0.006,
    tiempoAvisoCongelamiento: 80,
    duracionCongelamiento: 180,
    danioCongelamiento: 5
    },

    tiempoLimite: 40,

    jugador: {
        x: 505,
        y: 0
    },

    criaturas: [
        
        {
            tipo: "LoboArtico",
            x: 810,
            y: 10,
            velocidad: 4.8,
            rango: 260,
            danio: 20
        },

        {
            tipo: "EspirituHielo",
            x: 0,
            y: 0,
            velocidad: 2.6,
            danio: 12
        },

        {
            tipo: "EspirituHielo",
            x: 0,
            y: 530,
            velocidad: 2.6,
            danio: 12
        },

        {
            tipo: "OsoPolar",
            x: 360,
            y: 400,
            velocidad: 1.2,
            rango: 280,
            danio: 25
        },

        {
            tipo: "OsoPolar",
            x: 790,
            y: 360,
            velocidad: 1.2,
            rango: 280,
            danio: 25
        },

        {
            tipo: "PeligroFijo",
            subtipo: "munecoNieve",
            x: 1030,
            y: 220,
            width: 85,
            height: 85,
            danio: 15
        },

        {
            tipo: "PeligroFijo",
            subtipo: "munecoNieve",
            x: 680,
            y: 290,
            width: 85,
            height: 85,
            danio: 15
        },

        {
            tipo: "PeligroFijo",
            subtipo: "munecoNieve",
            x: 760,
            y: 100,
            width: 85,
            height: 85,
            danio: 15
        },

        {
            tipo: "PeligroFijo",
            subtipo: "munecoNieve",
            x: 910,
            y: 340,
            width: 85,
            height: 85,
            danio: 15
        },

        {
            tipo: "PeligroFijo",
            subtipo: "munecoNieve",
            x: 500,
            y: 510,
            width: 85,
            height: 85,
            danio: 15
        },

        {
            tipo: "PeligroFijo",
            subtipo: "munecoNieve",
            x: 345,
            y: 200,
            width: 85,
            height: 85,
            danio: 15
        },

        {
            tipo: "PeligroFijo",
            subtipo: "munecoNieve",
            x: 190,
            y: 510,
            width: 85,
            height: 85,
            danio: 15
        },

        {
            tipo: "PeligroFijo",
            subtipo: "munecoNieve",
            x: 670,
            y: 510,
            width: 85,
            height: 85,
            danio: 15
        },

    ],

    objetivo: {
        x: 860,
        y: 530,
        width: 55,
        height: 55
    },

    obstaculos: [

        {
            tipo: "hielo",
            x: 570,
            y: 0,
            width: 120,
            height: 90
        },

        {
            tipo: "hielo",
            x: 400,
            y: 0,
            width: 120,
            height: 90
        },


        {
            tipo: "hielo",
            x: 1005,
            y: 5,
            width: 100,
            height: 70
        },
        {
            tipo: "hielo",
            x: 1000,
            y: 0,
            width: 250,
            height: 160
        },
        {
            tipo: "hielo",
            x: 905,
            y: 430,
            width: 100,
            height: 70
        },
        {
            tipo: "igloo",
            x: 900,
            y: 425,
            width: 300,
            height: 180
        },

        {   
            tipo: "invisible",
            x: 1115,
            y: 0,
            width: 50,
            height: 600
        },

         {
            tipo: "hielo",
            x: 420,
            y: 190,
            width: 100,
            height: 70
        },

         {
            tipo: "hielo",
            x: 570,
            y: 190,
            width: 100,
            height: 70
        },

         {
            tipo: "igloo",
            x: 415,
            y: 190,
            width: 260,
            height: 220
        },

         {
            tipo: "hielo",
            x: 560,
            y: 330,
            width: 100,
            height: 70
        },

        {
            tipo: "hielo",
            x: 0,
            y: 0,
            width: 100,
            height: 70
        },

        {
            tipo: "hielo",
            x: 0,
            y: 50,
            width: 100,
            height: 70
        },

        {
            tipo: "hielo",
            x: 90,
            y: 0,
            width: 100,
            height: 70
        },

        
        {
            tipo: "hielo",
            x: 0,
            y: 480,
            width: 100,
            height: 70
        },

        {
            tipo: "hielo",
            x: 0,
            y: 530,
            width: 100,
            height: 70
        },

        {
            tipo: "hielo",
            x: 90,
            y: 530,
            width: 100,
            height: 70
        },

        {
            tipo: "hielo",
            x: 160,
            y: 260,
            width: 100,
            height: 70
        },

         {
            tipo: "hielo",
            x: 0,
            y: 260,
            width: 100,
            height: 70
        },
    ],

    zonasLentas: [
        {
            tipo: "nieve",
            x: 210,
            y: 340,
            width: 180,
            height: 90
        },
        {
            tipo: "nieve",
            x: 750,
            y: 160,
            width: 300,
            height: 190
        }
    ],

    powerUps: [
        {
            tipo: "vida",
            x: 110,
            y: 270,
            valor: 20,
            respawn: true,
            tiempoRespawn: 500
        },
        {
            tipo: "velocidad",
            x: 230,
            y: 70,
            valor: 1.1,
            duracion: 5000,
            respawn: false,
        },
        {
            tipo: "inmunidad",
            x: 900,
            y: 80,
            duracion: 2000,
            respawn: false
        }
    ],

    generadoresBolasNieve: [

        {
            frecuencia: 150,
            velocidad: 4
        },

        {
            frecuencia: 210,
            velocidad: 4
        },

         {
            frecuencia: 333,
            velocidad: 4
        }
    ]
};