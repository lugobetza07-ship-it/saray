// version 1.0.0

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function getUserInput(question) {
    return new Promise((resolve) => {
        rl.question(question + " ", (answer) => {
            resolve(answer);
        });
    });
}

// ------------------- VARIABLES INICIALES (Rúbrica) ----------------------
let username = "";
let palabraSecreta = "";
let intentosRestantes = 6;
let letrasAdivinadas = [];
let bonoPuntos = 50;

const listaPalabras = [
     "javascript", "programa", "sistema", "servidor", "internet", "codigo", "variable", "funcion", "objeto", "arreglo",
    "desarrollo", "terminal", "interfaz", "usuario", "continue", "enlace", "imagen", "video", "audio", "software",
    "hardware", "memoria", "nube", "red", "mensaje", "chat", "pantalla", "teclado", "raton", "cable",
    "mesa", "silla", "puerta", "ventana", "cocina", "plato", "vaso", "tenedor", "cuchara", "cama",
    "ropero", "espejo", "cuadro", "reloj", "maleta", "zapato", "camisa", "pantalon", "gorra", "libro",
    "planta", "bosque", "if", "desertico", "visual", "klk", "monte", "piedra", "tierra", "viento",
    "fuego", "estrella", "planeta", "cometa", "galaxia", "espacio", "sol", "luna", "nube", "trueno",
    "perro", "gato", "tigre", "leon", "elefante", "jirafa", "cebra", "mono", "lobo", "zorro",
    "pardo", "ballena", "tiburon", "delfin", "pulpo", "correr", "saltar", "dormir", "cantar", "bailar",
    "pensar", "buscar", "crear", "mirar", "hablar", "fuerte", "grande", "blanco", "negro", "verde"
];

// ------------------- FUNCIONES (Rúbrica) ----------------------

function iniciarPartida(nombreJugador) {
    console.log("¡Bienvenido/a " + nombreJugador + "! Tienes " + intentosRestantes + " intentos iniciales.");
}

function verificarLetra(letraIngresada, palabraOriginal) {
    if (palabraOriginal.includes(letraIngresada)) {
        return true;
    } else {
        return false;
    }
}

function calcularPuntaje(intentosFinales, bono) {
    return intentosFinales * bono;
}

// ------------------- LÓGICA PRINCIPAL ----------------------

async function startGame() {
    // 1. Pedir nombre (El await ahora está DENTRO de la función async)
    username = await getUserInput("¿Cual es tu nombre?");
    iniciarPartida(username);

    // 2. Configurar palabra
    palabraSecreta = listaPalabras[Math.floor(Math.random() * listaPalabras.length)];
    
    for (let i = 0; i < palabraSecreta.length; i = i + 1) {
        letrasAdivinadas.push("_");
    }

    // 3. Bucle de juego
    while (intentosRestantes > 0 && letrasAdivinadas.includes("_")) {
        console.log("\nPalabra: " + letrasAdivinadas.join(" "));
        console.log("Intentos restantes: " + intentosRestantes);

        let letra = await getUserInput("Introduce una letra:");
        let letraMinuscula = letra.toLowerCase();

        if (letraMinuscula.length === 1) {
            if (verificarLetra(letraMinuscula, palabraSecreta)) {
                console.log("¡Correcto!");
                for (let j = 0; j < palabraSecreta.length; j++) {
                    if (palabraSecreta[j] === letraMinuscula) {
                        letrasAdivinadas[j] = letraMinuscula;
                    }
                }
            } else {
                intentosRestantes = intentosRestantes - 1;
                console.log("Letra incorrecta.");
                
                // Validación especial (Rúbrica)
                if (intentosRestantes === 1) {
                    console.log("¡Cuidado! Te queda un solo intento.");
                }
            }
        }
    }

    // 4. Fin del juego
    if (!letrasAdivinadas.includes("_")) {
        let puntos = calcularPuntaje(intentosRestantes, bonoPuntos);
        console.log("\n¡GANASTE " + username + "! Tu puntaje es: " + puntos);
    } else {
        console.log("\nPerdiste. La palabra era: " + palabraSecreta);
    }

    return rl.close();
}

// Invocación única
startGame();