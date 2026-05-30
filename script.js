function normalizar(expr) {
    return expr
        .toLowerCase()
        .replace(/\s+/g, "")
        .replace(/-/g, "+-");
}

function splitTop(expr) {

    let res = [];
    let actual = "";
    let nivel = 0;

    for (let c of expr) {

        if (c === "(") nivel++;
        if (c === ")") nivel--;

        if (c === "+" && nivel === 0) {
            if (actual !== "") res.push(actual);
            actual = "";
        } else {
            actual += c;
        }
    }

    if (actual !== "") res.push(actual);

    return res;
}

function expandirMultiplicacion(expr) {

    let match = expr.match(/^(\d+)\((.+)\)$/);

    if (match) {
        let coef = match[1];
        let inside = match[2];

        let partes = splitTop(inside);

        return partes.map(p => coef + "*" + p).join("+");
    }

    return expr;
}

function integrarTermino(t) {

    if (/^(-?\d*)sin\(x\)$/.test(t)) {
        let c = t.match(/^(-?\d*)sin\(x\)$/)[1];
        if (c === "" || c === "+") c = 1;
        else if (c === "-") c = -1;
        return `-${c}cos(x)`;
    }

    if (/^(-?\d*)cos\(x\)$/.test(t)) {
        let c = t.match(/^(-?\d*)cos\(x\)$/)[1];
        if (c === "" || c === "+") c = 1;
        else if (c === "-") c = -1;
        return `${c}sin(x)`;
    }

    if (/^(-?\d*)e\^x$/.test(t)) {
        let c = t.match(/^(-?\d*)e\^x$/)[1];
        if (c === "" || c === "+") c = 1;
        else if (c === "-") c = -1;
        return `${c}e^x`;
    }

    if (/^(-?\d*)\/x$/.test(t)) {
        let c = t.match(/^(-?\d*)\/x$/)[1];
        if (c === "" || c === "+") c = 1;
        else if (c === "-") c = -1;
        return `${c}ln|x|`;
    }

    if (/^-?\d*x\^\d+$/.test(t)) {

        let [ , c, n ] = t.match(/^(-?\d*)x\^(\d+)$/);

        if (c === "" || c === "+") c = 1;
        else if (c === "-") c = -1;
        else c = parseFloat(c);

        let nuevo = parseInt(n) + 1;

        return `(${c}x^${nuevo})/${nuevo}`;
    }

    if (/^(-?\d*)x$/.test(t)) {
        let c = t.match(/^(-?\d*)x$/)[1];
        if (c === "" || c === "+") c = 1;
        else if (c === "-") c = -1;
        return `(${c}x^2)/2`;
    }

    if (/^-?\d+$/.test(t)) {
        return `${t}x`;
    }

    throw new Error();
}

function integrar() {

    let funcion = document.getElementById("funcion").value;

    if (!funcion) {
        document.getElementById("resultado").innerHTML =
            "Ingrese una función válida.";
        return;
    }

    funcion = normalizar(funcion);
    funcion = expandirMultiplicacion(funcion);

    try {

        let terminos = splitTop(funcion);
        let res = [];

        for (let t of terminos) {

            if (t.startsWith("(") && t.endsWith(")")) {
                t = t.slice(1, -1);
            }

            res.push(integrarTermino(t));
        }

        document.getElementById("resultado").innerHTML =
            "<strong>Integral:</strong> " + res.join(" + ") + " + C";

    } catch (e) {
        document.getElementById("resultado").innerHTML =
            "Función no reconocida.";
    }
}

function limpiar() {
    document.getElementById("funcion").value = "";
    document.getElementById("resultado").innerHTML = "Esperando función...";
}

window.onload = function () {
    document.getElementById("fecha").innerHTML =
        "Fecha: " + new Date().toLocaleDateString();
};