const palabras = [
    "PITAGORAS",
    "NUMEROS",
    "GEOMETRIA",
    "TRIANGULO",
    "TEOREMA",
    "MATEMATICAS"
];

const tamaño = 12;
let tablero = Array.from(
    { length: tamaño },
    () => Array(tamaño).fill("")
);

let seleccionadas = [];
let encontradas = [];

palabras.forEach((palabra, indice) => {
    for (let i = 0; i < palabra.length; i++) {
        tablero[indice * 2][i] = palabra[i];
    }
});

const letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

for (let fila = 0; fila < tamaño; fila++) {
    for (let columna = 0; columna < tamaño; columna++) {
        if (tablero[fila][columna] === "") {
            tablero[fila][columna] =
                letras[Math.floor(Math.random() * letras.length)];
        }
    }
}

const sopa = document.getElementById("sopa");

tablero.forEach((fila, numeroFila) => {
    fila.forEach((letra, numeroColumna) => {
        const celda = document.createElement("button");

        celda.textContent = letra;
        celda.classList.add("celda");

        celda.addEventListener("click", () => {
            if (celda.classList.contains("encontrada")) return;

            if (seleccionadas.includes(celda)) return;

            seleccionadas.push(celda);
            celda.classList.add("seleccionada");
        });

        sopa.appendChild(celda);
    });
});

function comprobarPalabra() {
    const palabra = seleccionadas
        .map(celda => celda.textContent)
        .join("");

    if (palabras.includes(palabra) && !encontradas.includes(palabra)) {
        encontradas.push(palabra);

        seleccionadas.forEach(celda => {
            celda.classList.remove("seleccionada");
            celda.classList.add("encontrada");
        });

        document.getElementById("mensaje").textContent =
            "¡Muy bien! Encontraste " + palabra;

        document.getElementById("progreso").textContent =
            "Palabras encontradas: " + encontradas.length + " de 6";

        if (encontradas.length === palabras.length) {
            document.getElementById("mensaje").textContent =
                "¡Felicidades! ¡Encontraste todas las palabras! 🌸";
        }

        seleccionadas = [];

    } else {
        document.getElementById("mensaje").textContent =
            "Inténtalo nuevamente. Revisa las letras seleccionadas.";

        limpiarSeleccion();
    }
}

function limpiarSeleccion() {
    seleccionadas.forEach(celda => {
        celda.classList.remove("seleccionada");
    });

    seleccionadas = [];
}