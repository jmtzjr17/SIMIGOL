export const nivel5 = {

    fondoSrc: "img/fondo4.png",

    evento: {
    tipo: "tormentaFinal",

    radioVision: 150,
    radioFogata: 200,

    frecuenciaRayos: 0.008,
    tiempoAvisoRayo: 40,
    tiempoImpactoRayo: 32,
    danioRayo: 50,

    frecuenciaViento: 0.009,
    duracionViento: 220,
    reduccionVelocidad: 0.45,
    empujeViento: 0.8,

    densidadLluvia: 500,

    // ACTIVAR TAMBIÉN EL EVENTO DE FANTASMAS
    fantasmasInfectados: true,
    minifantasmasPorContacto: 3,
    maximoMinifantasmas: 30
},
    

    tiempoLimite: 70,

    jugador: {
        x: 0,
        y: 0
    },

    criaturas: [
        {
            tipo: "Fantasma",
            x: 300,
            y: 120,
            velocidad: 3
        },

        {
            tipo: "Fantasma",
            x: 400,
            y: 120,
            velocidad: 3
        },

        {
            tipo: "Fantasma",
            x: 600,
            y: 120,
            velocidad: 3
        },

        {
            tipo: "Fantasma",
            x: 800,
            y: 380,
            velocidad: 3
        },

        {
            tipo: "Fantasma",
            x: 350,
            y: 90,
            velocidad: 3
        },

        {
            tipo: "Serpiente",
            x: 1000,
            y: 500,
            width: 38,
            height: 38,
            velocidad: 1,
            largo: 15,
            danio: 18,
            danioMancha: 1,
            duracionMancha: 120,
            separacion: 20
        },

         {
            tipo: "Serpiente",
            x: 1000,
            y: 20,
            width: 38,
            height: 38,
            velocidad: 1,
            largo: 15,
            danio: 20,
            danioMancha: 1,
            duracionMancha: 120,
            separacion: 16
        },
        
        {
        tipo: "PeligroFijo",
        subtipo: "fogata",
        x: 700,
        y: 0,
        width: 75,
        height: 75,
        danio: 0
        },
        
        {
        tipo: "PeligroFijo",
        subtipo: "fogata",
        x: 290,
        y: 460,
        width: 75,
        height: 75,
        danio: 0
        },

         {
        tipo: "PeligroFijo",
        subtipo: "fogata",
        x: 1050,
        y: 510,
        width: 75,
        height: 75,
        danio: 0
        }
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

    powerUps: [
        {
            tipo: "vida",
            x: 280,
            y: 300,
            valor: 25,
            respawn: true,
            tiempoRespawn: 300
        },
    ]
};