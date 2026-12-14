import { http, HttpResponse, delay } from 'msw';
import { graphql } from 'msw/graphql';

const apiGraphQL = graphql.link('/graphql');

export const dataEntrenamientos = [
    {
        id: 1,
        nombre: "Curl de biceps",
        img: "/img/curl-de-biceps.jpg",
        zona: "Brazos",
        categoria: "Fuerza",
        texto: "El curl de bíceps es un ejercicio de aislamiento monoarticular enfocado en desarrollar la fuerza y el volumen de la parte frontal del brazo. Consiste en flexionar el codo para acercar una carga (mancuernas, barra, polea o banda elástica) hacia los hombros venciendo la resistencia.",
        recomendacion: "2 a 4 series de 8 a 15 repeticiones (o un rango general de 6 a 20 repeticiones según el ejercicio)."
    },
    {
        id: 2,
        nombre: "Press de banca",
        img: "/img/press-de-banca.jpg",
        zona: "Pecho",
        categoria: "Fuerza",
        texto: "El press de banca es un ejercicio compuesto multiarticular orientado a desarrollar la fuerza y el volumen del pectoral mayor. Consiste en empujar una barra o mancuernas desde el pecho hacia arriba mientras se mantiene la espalda apoyada en un banco plano.",
        recomendacion: "2 a 4 series de 6 a 12 repeticiones, descansando 2 a 3 minutos entre series."
    },
    {
        id: 3,
        nombre: "Sentadilla libre",
        img: "/img/sentadilla-libre.jpg",
        zona: "Piernas",
        categoria: "Fuerza",
        texto: "La sentadilla es un movimiento fundamental de empuje de tren inferior que trabaja principalmente cuádriceps, glúteos e isquiotibiales. Consiste en flexionar rodillas y cadera para descender el torso manteniendo la espalda neutra antes de volver a la posición erguida.",
        recomendacion: "2 a 4 series de 6 a 12 repeticiones, descansando 2 a 3 minutos entre series."
    },
    {
        id: 4,
        nombre: "Dominadas",
        img: "/img/dominadas.jpg",
        zona: "Espalda",
        categoria: "Fuerza",
        texto: "Las dominadas son un ejercicio de tracción vertical con peso corporal enfocado en fortalecer el dorsal ancho, los romboides y los bíceps. Consiste en colgarse de una barra fija y elevar el cuerpo hasta que la barbilla supere la altura de las manos.",
        recomendacion: "2 a 4 series de 5 a 10 repeticiones; usa asistencia si aún no logras completar 5."
    },
    {
        id: 5,
        nombre: "Press militar",
        img: "/img/press-militar.jpg",
        zona: "Hombros",
        categoria: "Fuerza",
        texto: "El press militar es un ejercicio de empuje vertical diseñado para desarrollar los deltoides y el tríceps. Consiste en elevar una barra o mancuernas desde la altura de los hombros hasta extender los brazos por encima de la cabeza manteniendo el abdomen firme.",
        recomendacion: "2 a 4 series de 6 a 12 repeticiones, descansando 2 minutos entre series."
    },
    {
        id: 6,
        nombre: "Plancha abdominal",
        img: "/img/plancha-abdominal.jpg",
        zona: "Core",
        categoria: "Fuerza",
        texto: "La plancha es un ejercicio isométrico que fortalece la musculatura profunda del abdomen, la zona lumbar y los estabilizadores de la cadera. Consiste en mantener el cuerpo completamente recto y paralelo al suelo apoyándose sobre los antebrazos y las puntas de los pies.",
        recomendacion: "3 series de 20 a 60 segundos, manteniendo una buena postura."
    },
    {
        id: 7,
        nombre: "Peso muerto",
        img: "/img/peso-muerto.jpg",
        zona: "Cuerpo completo",
        categoria: "Fuerza",
        texto: "El peso muerto es un levantamiento compuesto que trabaja toda la cadena posterior, incluyendo glúteos, isquiotibiales y erectores espinales. Consiste en levantar una barra desde el suelo hasta la altura de la cadera mediante una bisagra controlada con la espalda recta.",
        recomendacion: "2 a 3 series de 5 a 8 repeticiones, descansando 2 a 3 minutos entre series."
    },
    {
        id: 8,
        nombre: "Running",
        img: "/img/running.jpg",
        zona: "Cuerpo completo",
        categoria: "Cardio",
        texto: "El running o carrera continua es un ejercicio aeróbico de impacto que mejora la capacidad cardiovascular, la resistencia pulmonar y la eficiencia metabólica. Consiste en desplazarse a pie a un ritmo sostenido o variable durante un tiempo o distancia determinados.",
        recomendacion: "20 a 40 minutos a ritmo moderado, 3 veces por semana."
    },
    {
        id: 9,
        nombre: "Ciclismo",
        img: "/img/ciclismo.jpg",
        zona: "Piernas",
        categoria: "Cardio",
        texto: "El ciclismo, tanto en ruta como en bicicleta estática, es un entrenamiento cardiovascular de bajo impacto articular. Consiste en pedalear de forma continua regulando la resistencia o la cadencia para fortalecer el tren inferior y potenciar la resistencia aeróbica.",
        recomendacion: "30 a 50 minutos a intensidad moderada, 3 veces por semana."
    },
    {
        id: 10,
        nombre: "Salto de cuerda",
        img: "/img/salto-de-cuerda.jpg",
        zona: "Cuerpo completo",
        categoria: "Cardio",
        texto: "El salto de cuerda es un ejercicio cardiovascular de alta intensidad que mejora la coordinación, la agilidad y la resistencia anaeróbica. Consiste en realizar saltos rítmicos y continuos sobre la punta de los pies mientras se hace girar una cuerda bajo el cuerpo.",
        recomendacion: "5 a 10 rondas de 30 a 60 segundos, con 30 segundos de descanso."
    },
    {
        id: 11,
        nombre: "Burpees",
        img: "/img/burpees.jpg",
        zona: "Cuerpo completo",
        categoria: "Cardio",
        texto: "Los burpees son un ejercicio metabólico explosivo que combina fuerza y acondicionamiento cardiovascular sin necesidad de equipamiento. Consiste en encadenar de forma fluida una sentadilla, una flexión de pecho en el suelo y un salto vertical con palmada.",
        recomendacion: "3 a 5 series de 8 a 15 repeticiones, con 60 segundos de descanso."
    }
];




export const handlers = [
   
    http.get("/api/entrenamientos", async () => {
        await delay(1000);
        return HttpResponse.json(dataEntrenamientos);
    }),
    apiGraphQL.query('ObtenerEntrenamiento', ({ variables }) => {
        const entrenamiento = dataEntrenamientos.find(v => v.id === variables.id);

        return HttpResponse.json({
            data: {
                entrenamiento: entrenamiento
                    ? {
                        nombre: entrenamiento.nombre,
                        img: entrenamiento.img,
                        zona: entrenamiento.zona,
                        categoria: entrenamiento.categoria,
                        texto: entrenamiento.texto,
                        recomendacion: entrenamiento.recomendacion
                    }
                    : null
            }
        });
    }),

];