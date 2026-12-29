/* =========================================
   SÚPER SIMÓN - ISLA JURÁSICA
   Movimiento y animaciones con spritesheets
========================================= */

/* ELEMENTOS */

const pantallaInicio = document.getElementById("inicio");
const pantallaMapa = document.getElementById("mapa");
const pantallaAventura = document.getElementById("aventura");
const pantallaMision = document.getElementById("mision");

const btnComenzar = document.getElementById("btnComenzar");
const btnVolver = document.getElementById("btnVolver");
const btnVolverMision = document.getElementById("btnVolverMision");
const btnMision = document.getElementById("btnMision");
const btnHablar = document.getElementById("btnHablar");
const btnHablarZona = document.getElementById("btnHablarZona");
const btnAventuras = document.getElementById("btnAventuras");
const btnExplorar = document.getElementById("btnExplorar");

const mensajeRex = document.getElementById("mensajeRex");
const consejoRex = document.getElementById("consejoRex");
const dialogoZona = document.getElementById("dialogoZona");

const tituloZona = document.getElementById("tituloZona");
const descripcionZona = document.getElementById("descripcionZona");
const iconoZona = document.getElementById("iconoZona");
const fondoMundo = document.getElementById("fondoMundo");

const personajeSimon = document.getElementById("personajeSimon");
const personajeRex = document.getElementById("personajeRex");
const gameWorld = document.getElementById("gameWorld");

const mensajeMundo = document.getElementById("mensajeMundo");
const totalEstrellas = document.getElementById("totalEstrellas");
const estrellasAventura = document.getElementById("estrellasAventura");
const resultadoMision = document.getElementById("resultadoMision");

const btnSaltar = document.getElementById("btnSaltar");


/* VARIABLES */

let estrellas = 0;
let zonaActual = "selva";
let misionCompletada = false;

let posicionSimon = 20;
let posicionRex = 8;

let direccion = 0;
let velocidad = 0.55;
let corriendo = false;

const distanciaRexPixeles = 100;
let distanciaRex = 12;
let ladoRex = -1;

let estaSaltando = false;
let tiempoSalto = 0;

let teclas = {
    izquierda: false,
    derecha: false
};

let animacionActiva = false;
let ultimoTiempo = 0;


/* ESCENARIOS */

const zonas = {

    cuartel: {
        titulo: "Cuartel Secreto",
        icono: "🏰",
        imagen: "img/cuartel.png",
        descripcion: "¡Bienvenido a tu base secreta de superhéroes!",
        dialogo: "¡Este es nuestro cuartel! Aquí prepararemos nuestras misiones."
    },

    selva: {
        titulo: "Selva Jurásica",
        icono: "🌳",
        imagen: "img/selva.png",
        descripcion: "¡Una selva llena de dinosaurios y misterios!",
        dialogo: "¡Simón! ¡Hay tres huevos de dinosaurio escondidos en esta selva! ¡Vamos a encontrarlos y rescatar al bebé dinosaurio!"
    },

    volcan: {
        titulo: "Volcán Misterioso",
        icono: "🌋",
        imagen: "img/volcan.png",
        descripcion: "¡Un volcán misterioso guarda grandes secretos!",
        dialogo: "¡Cuidado, Súper Simón! ¡Exploremos con mucha atención!"
    },

    cueva: {
        titulo: "Cueva de Cristales",
        icono: "💎",
        imagen: "img/cueva.png",
        descripcion: "¡Cristales mágicos iluminan esta misteriosa cueva!",
        dialogo: "¡Mira esos cristales! ¡Quizás esconden un tesoro!"
    },

    lago: {
        titulo: "Lago de los Dinosaurios",
        icono: "🦕",
        imagen: "img/lago.png",
        descripcion: "¡Muchos dinosaurios viven cerca de este hermoso lago!",
        dialogo: "¡Vamos a conocer a nuestros nuevos amigos dinosaurios!"
    }

};


/* CAMBIAR PANTALLAS */

function mostrarPantalla(pantalla) {

    [
        pantallaInicio,
        pantallaMapa,
        pantallaAventura,
        pantallaMision
    ].forEach(function(elemento) {
        elemento.classList.add("hidden");
    });

    pantalla.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* VOZ DE REX */

function rexHabla(mensaje) {

    if (!("speechSynthesis" in window)) {
        console.log(mensaje);
        return;
    }

    window.speechSynthesis.cancel();

    const voz = new SpeechSynthesisUtterance(mensaje);

    voz.lang = "es-CL";
    voz.rate = 0.9;
    voz.pitch = 1.3;
    voz.volume = 1;

    window.speechSynthesis.speak(voz);

}


/* CONTROL DE ANIMACIONES */

function cambiarAnimacion(personaje, estado) {

    personaje.classList.remove(
        "walking",
        "running",
        "jumping"
    );

    if (estado !== "idle") {
        personaje.classList.add(estado);
    }

}


/* COMENZAR */

btnComenzar.addEventListener("click", function() {

    mostrarPantalla(pantallaMapa);

    consejoRex.textContent =
        "¡Vamos a descubrir nuestra isla!";

    rexHabla(
        "¡Hola, Súper Simón! ¡Bienvenido a Isla Jurásica!"
    );

});


/* ABRIR ZONA */

function abrirZona(nombreZona) {

    const zona = zonas[nombreZona];

    if (!zona) return;

    detenerMovimiento();

    document.querySelectorAll(
        ".huevo-oculto, .bebe-dinosaurio, .fosil-oculto, .medalla-mision"
    ).forEach(function(elemento) {
        elemento.remove();
    });

    zonaActual = nombreZona;

    tituloZona.textContent = zona.titulo;
    iconoZona.textContent = zona.icono;
    descripcionZona.textContent = zona.descripcion;
    dialogoZona.textContent = zona.dialogo;

    fondoMundo.src = zona.imagen;
    fondoMundo.alt = zona.titulo;

    mensajeMundo.textContent =
        "¡Explora " + zona.titulo + ", Súper Simón!";

    reiniciarPersonajes();

    mostrarPantalla(pantallaAventura);

    rexHabla(zona.dialogo);

}


/* BOTONES DE LAS ZONAS */

document.querySelectorAll(".location").forEach(function(boton) {

    boton.addEventListener("click", function() {

        abrirZona(boton.dataset.zone);

    });

});


/* REINICIAR PERSONAJES */

function reiniciarPersonajes() {

    posicionSimon = 20;
    ladoRex = -1;

    posicionRex = posicionSimon - distanciaRex;

    personajeSimon.style.left = posicionSimon + "%";
    personajeRex.style.left = posicionRex + "%";

    personajeSimon.style.bottom = "10%";
    personajeRex.style.bottom = "10%";

    personajeSimon.classList.remove(
        "jumping",
        "facing-left",
        "walking",
        "running"
    );

    personajeRex.classList.remove(
        "facing-left",
        "walking",
        "running",
        "jumping"
    );

    cambiarAnimacion(personajeSimon, "idle");
    cambiarAnimacion(personajeRex, "idle");

    estaSaltando = false;
    tiempoSalto = 0;

}


/* VOLVER AL MAPA */

btnVolver.addEventListener("click", function() {

    detenerMovimiento();

    mostrarPantalla(pantallaMapa);

    consejoRex.textContent =
        "¡Elige otra zona para seguir explorando!";

});


/* REX HABLA EN EL MAPA */

btnHablar.addEventListener("click", function() {

    rexHabla(consejoRex.textContent);

});


/* REX HABLA EN LA AVENTURA */

btnHablarZona.addEventListener("click", function() {

    rexHabla(dialogoZona.textContent);

});


/* MIS AVENTURAS */

btnAventuras.addEventListener("click", function() {

    consejoRex.textContent =
        "¡Tu primera misión está lista! Vamos a rescatar los huevos.";

    rexHabla(
        "¡Súper Simón! Tenemos una misión importante."
    );

});


/* EXPLORAR ISLA */

btnExplorar.addEventListener("click", function() {

    abrirZona("selva");

});


/* =========================================
   MOVIMIENTO DE LOS PERSONAJES
========================================= */

function actualizarDireccion() {

    direccion = 0;

    if (teclas.izquierda) {
        direccion -= 1;
    }

    if (teclas.derecha) {
        direccion += 1;
    }

    if (direccion < 0) {

        personajeSimon.classList.add("facing-left");
        personajeRex.classList.add("facing-left");

    }

    if (direccion > 0) {

        personajeSimon.classList.remove("facing-left");
        personajeRex.classList.remove("facing-left");

    }

    if (direccion === 0) {

        if (!estaSaltando) {
            cambiarAnimacion(personajeSimon, "idle");
        }

        cambiarAnimacion(personajeRex, "idle");

    } else {

        const estadoMovimiento = corriendo ? "running" : "walking";

        if (!estaSaltando) {
            cambiarAnimacion(personajeSimon, estadoMovimiento);
        }

        cambiarAnimacion(personajeRex, estadoMovimiento);

    }

}


/* DETENER MOVIMIENTO */

function detenerMovimiento() {

    teclas.izquierda = false;
    teclas.derecha = false;

    direccion = 0;
    corriendo = false;
    velocidad = 0.55;

    cambiarAnimacion(personajeSimon, "idle");
    cambiarAnimacion(personajeRex, "idle");

    personajeSimon.classList.remove("jumping");

    estaSaltando = false;
    tiempoSalto = 0;

}


/* BUCLE PRINCIPAL DEL JUEGO */

function actualizarJuego(tiempo) {

    if (!animacionActiva) return;

    if (!ultimoTiempo) {
        ultimoTiempo = tiempo;
    }

    let delta = Math.min(
        (tiempo - ultimoTiempo) / 16.67,
        2
    );

    ultimoTiempo = tiempo;

    if (!pantallaAventura.classList.contains("hidden")) {

        const anchoMundo = gameWorld.clientWidth;
        const anchoSimon = personajeSimon.offsetWidth;

        const limiteDerecho =
            ((anchoMundo - anchoSimon) / anchoMundo) * 100;

        if (direccion !== 0) {

            posicionSimon += direccion * velocidad * delta;

            posicionSimon = Math.max(
                0,
                Math.min(limiteDerecho, posicionSimon)
            );

            personajeSimon.style.left =
                posicionSimon + "%";

        }

        if (direccion > 0) {
            ladoRex = -1;
        }

        if (direccion < 0) {
            ladoRex = 1;
        }

        distanciaRex = (distanciaRexPixeles / anchoMundo) * 100;

        const posicionObjetivoRex =
            posicionSimon + (distanciaRex * ladoRex);

        const diferenciaRex =
            posicionObjetivoRex - posicionRex;

        posicionRex += diferenciaRex * 0.08 * delta;

        posicionRex = Math.max(
            2,
            Math.min(90, posicionRex)
        );

        personajeRex.style.left =
            posicionRex + "%";

        if (estaSaltando) {

            tiempoSalto += delta;

            const progreso = tiempoSalto / 28;

            const altura = Math.sin(
                Math.min(progreso, 1) * Math.PI
            ) * 26;

            personajeSimon.style.bottom =
                (10 + altura) + "%";

            if (tiempoSalto >= 28) {

                estaSaltando = false;
                tiempoSalto = 0;

                personajeSimon.classList.remove("jumping");
                personajeSimon.style.bottom = "10%";

                if (direccion !== 0) {
                    cambiarAnimacion(
                        personajeSimon,
                        corriendo ? "running" : "walking"
                    );
                } else {
                    cambiarAnimacion(personajeSimon, "idle");
                }

            }

        }

    }

    requestAnimationFrame(actualizarJuego);

}


/* ACTIVAR BUCLE */

function activarJuego() {

    if (!animacionActiva) {

        animacionActiva = true;
        ultimoTiempo = 0;

        requestAnimationFrame(actualizarJuego);

    }

}


/* =========================================
   CONTROLES DEL TECLADO
========================================= */

document.addEventListener("keydown", function(evento) {

    if (pantallaAventura.classList.contains("hidden")) return;

    const tecla = evento.key.toLowerCase();

    if (
        tecla === "arrowleft" ||
        tecla === "arrowright" ||
        tecla === " " ||
        tecla === "arrowup"
    ) {
        evento.preventDefault();
    }

    if (tecla === "shift") {
        corriendo = true;
        velocidad = 0.95;
    }

    if (tecla === "arrowleft" || tecla === "a") {
        teclas.izquierda = true;
    }

    if (tecla === "arrowright" || tecla === "d") {
        teclas.derecha = true;
    }

    if (
        tecla === " " ||
        tecla === "arrowup" ||
        tecla === "w"
    ) {
        saltar();
    }

    actualizarDireccion();
    activarJuego();

});


document.addEventListener("keyup", function(evento) {

    const tecla = evento.key.toLowerCase();

    if (tecla === "shift") {
        corriendo = false;
        velocidad = 0.55;
    }

    if (tecla === "arrowleft" || tecla === "a") {
        teclas.izquierda = false;
    }

    if (tecla === "arrowright" || tecla === "d") {
        teclas.derecha = false;
    }

    actualizarDireccion();

});


window.addEventListener("blur", function() {

    detenerMovimiento();

});


/* =========================================
   CONTROLES TÁCTILES
========================================= */

function configurarControl(idBoton, direccionControl) {

    const boton = document.getElementById(idBoton);

    boton.addEventListener("pointerdown", function(evento) {

        evento.preventDefault();

        teclas[direccionControl] = true;

        boton.classList.add("pressed");

        actualizarDireccion();
        activarJuego();

    });

    function soltar() {

        teclas[direccionControl] = false;

        boton.classList.remove("pressed");

        actualizarDireccion();

    }

    boton.addEventListener("pointerup", soltar);
    boton.addEventListener("pointercancel", soltar);
    boton.addEventListener("lostpointercapture", soltar);

    boton.addEventListener("pointerleave", function(evento) {

        if (evento.buttons === 0) {
            soltar();
        }

    });

}


configurarControl("btnIzquierda", "izquierda");
configurarControl("btnDerecha", "derecha");


/* =========================================
   SALTAR
========================================= */

function saltar() {

    if (pantallaAventura.classList.contains("hidden")) return;

    if (estaSaltando) return;

    estaSaltando = true;
    tiempoSalto = 0;

    cambiarAnimacion(personajeSimon, "jumping");

    activarJuego();

}


btnSaltar.addEventListener("pointerdown", function(evento) {

    evento.preventDefault();

    btnSaltar.classList.add("pressed");

    saltar();

});

btnSaltar.addEventListener("pointerup", function() {

    btnSaltar.classList.remove("pressed");

});

btnSaltar.addEventListener("pointercancel", function() {

    btnSaltar.classList.remove("pressed");

});


/* =========================================
   SISTEMA DE MISIONES POR ZONA
========================================= */

const iconoMision = document.querySelector(".mission-icon");
const tituloMision = pantallaMision.querySelector(".mission-content h2");
const preguntaMision = document.getElementById("preguntaMision");
const huevos = document.getElementById("huevos");

const botonesRespuesta = document.querySelectorAll(
    ".answer-buttons button"
);


const misiones = {

    selva: {
        icono: "🥚",
        titulo: "¡Rescate jurásico!",
        pregunta: "¿Cuántos huevos debemos rescatar?",
        imagen: "🥚 🥚 🥚",
        respuestaCorrecta: 3,
        respuestas: [2, 3, 4]
    },

    cuartel: {
        icono: "🦴",
        titulo: "¡El fósil perdido!",
        pregunta: "¿Cuántos fósiles encontramos?",
        imagen: "🦴 🦴 🦴 🦴",
        respuestaCorrecta: 4,
        respuestas: [2, 3, 4]
    },

    volcan: {
        icono: "🌋",
        titulo: "¡El volcán misterioso!",
        pregunta: "¿Cuántos volcanes aparecen en la imagen?",
        imagen: "🌋 🌋",
        respuestaCorrecta: 2,
        respuestas: [2, 3, 4]
    },

    cueva: {
        icono: "💎",
        titulo: "¡El tesoro escondido!",
        pregunta: "¿Cuántos cristales encontramos?",
        imagen: "💎 💎 💎 💎",
        respuestaCorrecta: 4,
        respuestas: [2, 3, 4]
    },

    lago: {
        icono: "🦕",
        titulo: "¡Amigos dinosaurios!",
        pregunta: "¿Cuántos dinosaurios ves?",
        imagen: "🦕 🦖 🦕",
        respuestaCorrecta: 3,
        respuestas: [2, 3, 4]
    }

};


let misionesCompletadas = {
    selva: false,
    cuartel: false,
    volcan: false,
    cueva: false,
    lago: false
};


/* CARGAR MISIÓN DE PREGUNTAS */

function cargarMision(zona) {

    const mision = misiones[zona];

    if (!mision) {
        console.error("No existe una misión para la zona:", zona);
        return;
    }

    misionCompletada = false;

    iconoMision.textContent = mision.icono;
    tituloMision.textContent = mision.titulo;
    preguntaMision.textContent = mision.pregunta;
    huevos.textContent = mision.imagen;

    resultadoMision.textContent = "";
    resultadoMision.className = "";

    botonesRespuesta.forEach(function(boton, indice) {

        boton.textContent = mision.respuestas[indice];
        boton.dataset.answer = mision.respuestas[indice];
        boton.disabled = false;

    });

}


/* =========================================
   BÚSQUEDA DE HUEVOS EN LA SELVA
========================================= */

let huevosEncontrados = 0;
let fosilesEncontrados = 0;


function iniciarBusquedaHuevos() {

    detenerMovimiento();

    document.querySelectorAll(
        ".huevo-oculto, .bebe-dinosaurio, .fosil-oculto, .medalla-mision"
    ).forEach(function(elemento) {
        elemento.remove();
    });

    huevosEncontrados = 0;

    mensajeMundo.textContent =
        "¡Encuentra los 3 huevos escondidos! 🥚";

    rexHabla(
        "¡Simón! Hay tres huevos escondidos en la selva. ¡Encuéntralos!"
    );

    const posiciones = [20, 48, 78];

    posiciones.forEach(function(posicion) {

        const huevo = document.createElement("button");

        huevo.textContent = "🥚";
        huevo.className = "huevo-oculto";
        huevo.type = "button";
        huevo.setAttribute("aria-label", "Huevo escondido");

        huevo.style.position = "absolute";
        huevo.style.left = posicion + "%";
        huevo.style.bottom = "18%";
        huevo.style.fontSize = "38px";
        huevo.style.background = "transparent";
        huevo.style.border = "none";
        huevo.style.cursor = "pointer";
        huevo.style.zIndex = "10";

        huevo.addEventListener("click", function() {

            if (huevo.disabled) return;

            huevo.disabled = true;

            huevo.style.transition =
                "transform 0.3s ease, opacity 0.3s ease";

            huevo.style.transform =
                "translateY(-35px) scale(1.6) rotate(20deg)";

            huevo.style.opacity = "0";

            setTimeout(function() {
                huevo.remove();
            }, 300);

            huevosEncontrados++;

            mensajeMundo.textContent =
                "¡Encontraste " + huevosEncontrados + " de 3 huevos! 🥚";

            if (huevosEncontrados === 3) {

                mensajeMundo.textContent =
                    "🥚 ¡Encontraste todos los huevos! ¡Rescata al bebé dinosaurio!";

                rexHabla(
                    "¡Muy bien, Simón! Encontraste los tres huevos. ¡Mira! ¡Un bebé dinosaurio necesita ayuda! Haz clic sobre él para rescatarlo."
                );

                /* BEBÉ DINOSAURIO CON IMAGEN REAL */

                const bebe = document.createElement("button");

                bebe.className = "bebe-dinosaurio";
                bebe.type = "button";
                bebe.setAttribute(
                    "aria-label",
                    "Rescatar bebé dinosaurio"
                );

                bebe.style.position = "absolute";
                bebe.style.left = "50%";
                bebe.style.top = "45%";
                bebe.style.transform = "translate(-50%, -50%)";
                bebe.style.width = "160px";
                bebe.style.height = "160px";
                bebe.style.background = "transparent";
                bebe.style.border = "none";
                bebe.style.padding = "0";
                bebe.style.cursor = "pointer";
                bebe.style.zIndex = "9999";

                const imagenBebe = document.createElement("img");

                imagenBebe.src = "img/bebe-dinosaurio.png";
                imagenBebe.alt = "Bebé dinosaurio";
                imagenBebe.style.width = "100%";
                imagenBebe.style.height = "100%";
                imagenBebe.style.objectFit = "contain";
                imagenBebe.style.filter =
                    "drop-shadow(3px 5px 5px rgba(0,0,0,0.35))";

                bebe.appendChild(imagenBebe);

                bebe.addEventListener("click", function() {

                    if (misionesCompletadas.selva) return;

                    bebe.remove();

                    misionesCompletadas.selva = true;

                    estrellas++;

                    totalEstrellas.textContent = estrellas;
                    estrellasAventura.textContent = estrellas;

                    mensajeMundo.textContent =
                        "🏆 ¡RESCATASTE AL BEBÉ DINOSAURIO! ⭐";

                    rexHabla(
                        "¡Increíble, Súper Simón! ¡Rescataste al bebé dinosaurio! ¡Eres el héroe de Isla Jurásica!"
                    );

                    const medalla = document.createElement("div");

                    medalla.className = "medalla-mision";
                    medalla.textContent = "🏆 ¡HÉROE JURÁSICO!";

                    medalla.style.position = "absolute";
                    medalla.style.top = "25%";
                    medalla.style.left = "50%";
                    medalla.style.transform = "translateX(-50%)";
                    medalla.style.fontSize = "28px";
                    medalla.style.fontWeight = "bold";
                    medalla.style.zIndex = "9999";
                    medalla.style.background = "#fff4bd";
                    medalla.style.padding = "12px";
                    medalla.style.borderRadius = "15px";

                    gameWorld.appendChild(medalla);

                    setTimeout(function() {
                        medalla.remove();
                    }, 4000);

                });

                gameWorld.appendChild(bebe);

            } else {

                rexHabla("¡Muy bien! ¡Encontraste un huevo!");

            }

        });

        gameWorld.appendChild(huevo);

    });

}


/* =========================================
   BÚSQUEDA DE FÓSILES EN EL CUARTEL
========================================= */

function iniciarBusquedaFosiles() {

    detenerMovimiento();

    document.querySelectorAll(
        ".huevo-oculto, .bebe-dinosaurio, .fosil-oculto, .medalla-mision"
    ).forEach(function(elemento) {
        elemento.remove();
    });

    fosilesEncontrados = 0;

    mensajeMundo.textContent =
        "¡Encuentra los 4 fósiles perdidos! 🦴";

    rexHabla(
        "¡Simón! Hay cuatro fósiles escondidos en el cuartel. ¡Vamos a encontrarlos!"
    );

    const posiciones = [15, 38, 62, 82];

    posiciones.forEach(function(posicion) {

        const fosil = document.createElement("button");

        fosil.textContent = "🦴";
        fosil.className = "fosil-oculto";
        fosil.type = "button";
        fosil.setAttribute("aria-label", "Fósil escondido");

        fosil.style.position = "absolute";
        fosil.style.left = posicion + "%";
        fosil.style.bottom = "18%";
        fosil.style.fontSize = "38px";
        fosil.style.background = "transparent";
        fosil.style.border = "none";
        fosil.style.cursor = "pointer";
        fosil.style.zIndex = "10";

        fosil.addEventListener("click", function() {

            if (fosil.disabled) return;

            fosil.disabled = true;

            fosil.style.transition =
                "transform 0.3s ease, opacity 0.3s ease";

            fosil.style.transform =
                "translateY(-35px) scale(1.6) rotate(20deg)";

            fosil.style.opacity = "0";

            setTimeout(function() {
                fosil.remove();
            }, 300);

            fosilesEncontrados++;

            mensajeMundo.textContent =
                "¡Encontraste " + fosilesEncontrados + " de 4 fósiles! 🦴";

            if (fosilesEncontrados === 4) {

                misionesCompletadas.cuartel = true;

                estrellas++;

                totalEstrellas.textContent = estrellas;
                estrellasAventura.textContent = estrellas;

                mensajeMundo.textContent =
                    "🏆 ¡ENCONTRASTE TODOS LOS FÓSILES! ⭐";

                rexHabla(
                    "¡Fantástico, Simón! ¡Encontraste los cuatro fósiles!"
                );

                const medalla = document.createElement("div");

                medalla.className = "medalla-mision";
                medalla.textContent = "🏆 ¡ARQUEÓLOGO JURÁSICO!";

                medalla.style.position = "absolute";
                medalla.style.top = "25%";
                medalla.style.left = "50%";
                medalla.style.transform = "translateX(-50%)";
                medalla.style.fontSize = "24px";
                medalla.style.fontWeight = "bold";
                medalla.style.zIndex = "20";
                medalla.style.background = "#fff4bd";
                medalla.style.padding = "12px";
                medalla.style.borderRadius = "15px";

                gameWorld.appendChild(medalla);

                setTimeout(function() {
                    medalla.remove();
                }, 3000);

            } else {

                rexHabla("¡Muy bien! ¡Encontraste un fósil!");

            }

        });

        gameWorld.appendChild(fosil);

    });

}


/* =========================================
   COMENZAR MISIÓN
========================================= */

btnMision.addEventListener("click", function() {

    detenerMovimiento();

    if (misionesCompletadas[zonaActual]) {

        mensajeMundo.textContent =
            "¡Ya completaste esta misión! ⭐";

        rexHabla(
            "¡Muy bien, Súper Simón! Ya completaste este desafío."
        );

        return;
    }

    if (zonaActual === "selva") {

        iniciarBusquedaHuevos();
        return;

    }

    if (zonaActual === "cuartel") {

        iniciarBusquedaFosiles();
        return;

    }

    cargarMision(zonaActual);

    mostrarPantalla(pantallaMision);

    rexHabla(
        "¡Vamos, Súper Simón! Tenemos una misión en esta zona."
    );

});


/* =========================================
   RESPUESTAS DE LAS MISIONES
========================================= */

botonesRespuesta.forEach(function(boton) {

    boton.addEventListener("click", function() {

        if (misionCompletada) return;

        const respuesta = Number(boton.dataset.answer);
        const mision = misiones[zonaActual];

        if (!mision) return;

        if (respuesta === mision.respuestaCorrecta) {

            misionCompletada = true;
            misionesCompletadas[zonaActual] = true;

            estrellas++;

            totalEstrellas.textContent = estrellas;
            estrellasAventura.textContent = estrellas;

            resultadoMision.textContent =
                "¡Excelente, Súper Simón! ¡Misión completada! ⭐";

            resultadoMision.className = "correcto";

            botonesRespuesta.forEach(function(elemento) {
                elemento.disabled = true;
            });

            rexHabla(
                "¡Lo lograste, campeón! ¡Ganaste una estrella!"
            );

        } else {

            resultadoMision.textContent =
                "¡Casi lo logras! ¡Inténtalo nuevamente! 🦖";

            resultadoMision.className = "incorrecto";

            rexHabla(
                "¡No pasa nada, Súper Simón! ¡Intentémoslo otra vez!"
            );

        }

    });

});


/* =========================================
   VOLVER DE LA MISIÓN
========================================= */

btnVolverMision.addEventListener("click", function() {

    mostrarPantalla(pantallaAventura);

    activarJuego();

});


/* =========================================
   MENSAJE INICIAL
========================================= */

window.addEventListener("load", function() {

    mensajeRex.textContent =
        "¡Hola, Súper Simón! ¡Soy Rex y seré tu compañero de aventuras!";

});