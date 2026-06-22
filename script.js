const bancoPreguntas = [
    {
        pregunta: "¿Qué es Big Data?",
        opciones: [
            "Un programa para editar imágenes.",
            "Un conjunto de tecnologías para almacenar y analizar grandes cantidades de datos.",
            "Una red social."
        ],
        correcta: 1
    },
    {
        pregunta: "¿Cuál de estas NO es una de las 5 V del Big Data?",
        opciones: [
            "Volumen.",
            "Veracidad.",
            "Virtualidad."
        ],
        correcta: 2
    },
    {
        pregunta: "¿A qué se refiere la V de Volumen?",
        opciones: [
            "A la cantidad de datos.",
            "A la velocidad de internet.",
            "Al valor económico de una empresa."
        ],
        correcta: 0
    },
    {
        pregunta: "¿Qué significa la V de Velocidad?",
        opciones: [
            "La rapidez de una computadora.",
            "Datos generados constantemente.",
            "El tiempo que tarda una búsqueda en Google."
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué representa la V de Variedad?",
        opciones: [
            "Diferentes tipos de datos.",
            "Diferentes usuarios.",
            "Diferentes empresas."
        ],
        correcta: 0
    },
    {
        pregunta: "¿Qué significa la V de Veracidad?",
        opciones: [
            "Cantidad de información.",
            "Calidad y confiabilidad de los datos.",
            "Tiempo de procesamiento."
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué representa la V de Valor?",
        opciones: [
            "Información útil obtenida de los datos.",
            "El precio de los equipos.",
            "El tamaño de una base de datos."
        ],
        correcta: 0
    },
    {
        pregunta: "¿Cuál es el primer paso del funcionamiento del Big Data?",
        opciones: [
            "Procesamiento.",
            "Recolección de datos.",
            "Análisis."
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué etapa viene después del almacenamiento?",
        opciones: [
            "Procesamiento.",
            "Eliminación.",
            "Visualización."
        ],
        correcta: 0
    },
    {
        pregunta: "¿Cuál de estas es una ventaja del Big Data?",
        opciones: [
            "Riesgos de privacidad.",
            "Mayor eficiencia en empresas.",
            "Costos de implementación."
        ],
        correcta: 1
    },
    {
        pregunta: "¿Cuál de estas es una desventaja del Big Data?",
        opciones: [
            "Detección de tendencias.",
            "Personalización de servicios.",
            "Riesgos para la privacidad."
        ],
        correcta: 2
    },
    {
        pregunta: "¿Qué empresa utiliza Big Data para recomendar series y películas?",
        opciones: [
            "Netflix.",
            "Paint.",
            "WinRAR."
        ],
        correcta: 0
    },
    {
        pregunta: "¿Qué empresa analiza miles de millones de búsquedas mediante Big Data?",
        opciones: [
            "Google.",
            "Spotify.",
            "WhatsApp."
        ],
        correcta: 0
    },
    {
        pregunta: "¿Para qué usa Spotify el Big Data?",
        opciones: [
            "Para fabricar auriculares.",
            "Para recomendar música según los gustos del usuario.",
            "Para crear videojuegos."
        ],
        correcta: 1
    },
    {
        pregunta: "¿Cómo ayuda el Big Data en el área de la salud?",
        opciones: [
            "Analizando historiales médicos para detectar patrones y predecir brotes.",
            "Reemplazando médicos.",
            "Fabricando medicamentos automáticamente."
        ],
        correcta: 0
    },
    {
        pregunta: "Según la conclusión de la presentación, ¿dónde generamos datos constantemente?",
        opciones: [
            "Solo en computadoras empresariales.",
            "Al usar internet, redes sociales y aplicaciones.",
            "Únicamente en bancos."
        ],
        correcta: 1
    }
];

const CANTIDAD_PREGUNTAS = 10;
const FEEDBACK_MS = 1000;

let indice = 0;
let puntaje = 0;
let correctas = 0;
let respuestaBloqueada = false;
let opcionesActuales = [];
let preguntas = [];

const pantallaQuiz = document.getElementById("pantallaQuiz");
const pantallaFinal = document.getElementById("pantallaFinal");
const pregunta = document.getElementById("pregunta");
const respuestas = document.getElementById("respuestas");
const btnSiguiente = document.getElementById("btnSiguiente");
const btnReiniciar = document.getElementById("btnReiniciar");
const contadorPregunta = document.getElementById("contadorPregunta");
const contadorPuntos = document.getElementById("contadorPuntos");
const puntajeFinal = document.getElementById("puntajeFinal");
const correctasFinal = document.getElementById("correctasFinal");
const mensajeFinal = document.getElementById("mensajeFinal");

function mezclarArray(array) {
    const copia = [...array];

    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }

    return copia;
}

function mezclarOpciones(actual) {
    const opciones = actual.opciones.map((opcion, indiceOpcion) => ({
        texto: opcion,
        correcta: indiceOpcion === actual.correcta
    }));

    return mezclarArray(opciones);
}

function prepararPartida() {
    preguntas = mezclarArray(bancoPreguntas).slice(0, CANTIDAD_PREGUNTAS);
    indice = 0;
    puntaje = 0;
    correctas = 0;
    respuestaBloqueada = false;
}

function mostrarPregunta() {
    const actual = preguntas[indice];
    opcionesActuales = mezclarOpciones(actual);

    contadorPregunta.textContent = `Pregunta ${indice + 1} de ${preguntas.length}`;
    contadorPuntos.textContent = `Puntos: ${puntaje}`;
    pregunta.textContent = actual.pregunta;
    respuestas.innerHTML = "";
    respuestaBloqueada = false;
    btnSiguiente.disabled = false;

    opcionesActuales.forEach((opcion, i) => {
        const etiqueta = document.createElement("label");
        etiqueta.className = "opcion";
        etiqueta.innerHTML = `
            <input type="radio" name="respuesta" value="${i}">
            <span>${opcion.texto}</span>
        `;
        etiqueta.querySelector("input").addEventListener("change", () => {
            document.querySelectorAll(".opcion").forEach((nodo) => {
                nodo.classList.remove("seleccionada");
            });
            etiqueta.classList.add("seleccionada");
        });
        respuestas.appendChild(etiqueta);
    });

    btnSiguiente.textContent = indice === preguntas.length - 1 ? "Finalizar" : "Siguiente";
}

function mostrarResultado() {
    let textoMensaje = "";

    if (correctas === preguntas.length) {
        textoMensaje = "Experto en Big Data";
    } else if (correctas >= 7) {
        textoMensaje = "Buen trabajo";
    } else if (correctas >= 3) {
        textoMensaje = "Repasá algunos conceptos";
    } else {
        textoMensaje = "Necesitás volver a ver la presentación";
    }

    pantallaQuiz.classList.add("oculto");
    pantallaFinal.classList.remove("oculto");
    puntajeFinal.textContent = `Puntaje obtenido: ${puntaje}/${preguntas.length}`;
    correctasFinal.textContent = `Respuestas correctas: ${correctas}/${preguntas.length}`;
    mensajeFinal.textContent = textoMensaje;
}

function pintarFeedback(respuestaUsuario) {
    const opciones = [...document.querySelectorAll(".opcion")];
    opciones.forEach((opcion, i) => {
        const input = opcion.querySelector("input");
        opcion.classList.add("deshabilitada");
        input.disabled = true;
        opcion.classList.remove("seleccionada");

        if (opcionesActuales[i].correcta) {
            opcion.classList.add("correcta");
        }

        if (i === respuestaUsuario && !opcionesActuales[i].correcta) {
            opcion.classList.add("incorrecta");
        }
    });
}

btnSiguiente.addEventListener("click", () => {
    const seleccion = document.querySelector('input[name="respuesta"]:checked');

    if (!seleccion) {
        return;
    }

    if (respuestaBloqueada) {
        return;
    }

    const respuestaUsuario = Number(seleccion.value);

    pintarFeedback(respuestaUsuario);

    if (opcionesActuales[respuestaUsuario].correcta) {
        puntaje++;
        correctas++;
    }

    contadorPuntos.textContent = `Puntos: ${puntaje}`;
    respuestaBloqueada = true;
    btnSiguiente.disabled = true;

    setTimeout(() => {
        indice++;

        if (indice < preguntas.length) {
            mostrarPregunta();
        } else {
            mostrarResultado();
        }
    }, FEEDBACK_MS);

});

btnReiniciar.addEventListener("click", () => {
    prepararPartida();
    pantallaFinal.classList.add("oculto");
    pantallaQuiz.classList.remove("oculto");
    mostrarPregunta();
});

prepararPartida();
mostrarPregunta();
