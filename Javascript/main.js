const pantalla = document.querySelector(".pantalla");
const botones = document.querySelectorAll("button");

let expresion = "";
let modo = "DEG"; // Modo inicial

const degBtn = document.getElementById("degBtn");
const radBtn = document.getElementById("radBtn");

// ===============================
// CAMBIO DE MODO DEG / RAD
// ===============================

degBtn.addEventListener("click", () => {
    modo = "DEG";
    degBtn.style.background = "#00e676";
    radBtn.style.background = "#5c6bc0";
});

radBtn.addEventListener("click", () => {
    modo = "RAD";
    radBtn.style.background = "#00e676";
    degBtn.style.background = "#5c6bc0";
});

// ===============================
// CONVERSIÓN A RADIANES
// ===============================

function toRadians(grados) {
    return grados * (Math.PI / 180);
}

// ===============================
// EVALUAR EXPRESIÓN
// ===============================

function evaluar(expr) {
    try {

        // Potencia ^
        expr = expr.replace(/\^/g, "**");

        // π
        expr = expr.replace(/π/g, Math.PI);

        // SIN
        expr = expr.replace(/sin\((.*?)\)/g, (_, v) =>
            `Math.sin(${modo === "DEG" ? toRadians(eval(v)) : eval(v)})`
        );

        // COS
        expr = expr.replace(/cos\((.*?)\)/g, (_, v) =>
            `Math.cos(${modo === "DEG" ? toRadians(eval(v)) : eval(v)})`
        );

        // TAN
        expr = expr.replace(/tan\((.*?)\)/g, (_, v) =>
            `Math.tan(${modo === "DEG" ? toRadians(eval(v)) : eval(v)})`
        );

        // LOG base 10
        expr = expr.replace(/log\((.*?)\)/g, (_, v) =>
            `Math.log10(${eval(v)})`
        );

        // LN
        expr = expr.replace(/ln\((.*?)\)/g, (_, v) =>
            `Math.log(${eval(v)})`
        );

        // RAÍZ
        expr = expr.replace(/√\((.*?)\)/g, (_, v) =>
            `Math.sqrt(${eval(v)})`
        );

        let resultado = Function("return " + expr)();

        if (!isFinite(resultado)) return "Error";

        return resultado;

    } catch {
        return "Error";
    }
}

// ===============================
// MANEJO DE BOTONES
// ===============================

botones.forEach(boton => {
    boton.addEventListener("click", () => {

        const valor = boton.innerText;

        // AC
        if (valor === "AC") {
            expresion = "";
            pantalla.textContent = "";
            return;
        }

        // DEL
        if (valor === "DEL") {
            expresion = expresion.slice(0, -1);
            pantalla.textContent = expresion;
            return;
        }

        // =
        if (valor === "=") {
            const resultado = evaluar(expresion);
            pantalla.textContent = resultado;
            expresion = resultado.toString();
            return;
        }

        // Evitar que DEG/RAD se agreguen a la expresión
        if (valor === "DEG" || valor === "RAD") {
            return;
        }

        // Agregar a expresión
        expresion += valor;
        pantalla.textContent = expresion;
    });
});