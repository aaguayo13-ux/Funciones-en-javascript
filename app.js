// ==========================================
// 🧩 EJERCICIOS BÁSICOS
// ==========================================

// Ejercicio 1: Función Tradicional (Par o Impar)
function esPar(numero) {
    let resultado = "";
    if (numero % 2 === 0) {
        resultado = "par";
    } else {
        resultado = "impar";
    }
    document.getElementById("ejercicio1").innerHTML = `<strong>Ejercicio 1:</strong> El número ${numero} es ${resultado}.`;
}
esPar(8); // Llamada a la función


// Ejercicio 2: Función Anónima (Factorial)
const calcularFactorial = function(numero) {
    let factorial = 1;
    for (let i = 1; i <= numero; i++) {
        factorial *= i;
    }
    document.getElementById("ejercicio2").innerHTML = `<strong>Ejercicio 2:</strong> El factorial de ${numero} es ${factorial}.`;
};
calcularFactorial(5); // Llamada a la función


// Ejercicio 3: Arrow Function (Cuadrado)
const calcularCuadradoArrow = (numero) => {
    let cuadrado = numero * numero;
    document.getElementById("ejercicio3").innerHTML = `<strong>Ejercicio 3:</strong> El cuadrado de ${numero} es ${cuadrado}.`;
};
calcularCuadradoArrow(6); // Llamada a la función


// Ejercicio 4: Comparación de Tipos de Funciones (Cuadrado)
function cuadradoTradicional(n) { return n * n; }
const cuadradoAnonima = function(n) { return n * n; };
const cuadradoFlecha = (n) => n * n;

let numPrueba = 4;
document.getElementById("ejercicio4").innerHTML = `
    <strong>Ejercicio 4 (Comparación para el número ${numPrueba}):</strong><br>
    - Resultado Tradicional: ${cuadradoTradicional(numPrueba)}<br>
    - Resultado Anónima: ${cuadradoAnonima(numPrueba)}<br>
    - Resultado Arrow: ${cuadradoFlecha(numPrueba)}
`;


// Ejercicio 5: Combinación de Funciones
// 3. Arrow function (es llamada por la anónima)
const funcionFlechaEx5 = (texto) => texto + " -> (Termina en Arrow Function) ✅";

// 2. Función Anónima (es llamada por la tradicional y llama a la arrow)
const funcionAnonimaEx5 = function(texto) {
    let nuevoTexto = texto + " -> (Pasa por Anónima)";
    return funcionFlechaEx5(nuevoTexto);
};

// 1. Función Tradicional (inicia la cadena)
function funcionTradicionalEx5() {
    let textoInicial = "(Inicia en Tradicional)";
    let resultadoFinal = funcionAnonimaEx5(textoInicial);
    
    document.getElementById("ejercicio5").innerHTML = `<strong>Ejercicio 5:</strong> ${resultadoFinal}`;
}
funcionTradicionalEx5(); // Dispara la reacción en cadena


// ==========================================
// 🚀 RETO INTEGRADOR
// ==========================================

// 1. Función Tradicional: Determinar si es positivo, negativo o cero
function evaluarSigno(numero) {
    if (numero > 0) return "positivo";
    if (numero < 0) return "negativo";
    return "cero";
}

// 2. Función Anónima: Calcular suma y resta
const operacionesBasicas = function(a, b) {
    let suma = a + b;
    let resta = a - b;
    return `Suma: ${suma} | Resta: ${resta}`;
};

// 3. Arrow Function: Calcular multiplicación
const multiplicarNumeros = (a, b) => a * b;

// 4. Función Principal (Tradicional): Orquesta todo el reto
function ejecutarCalculadora() {
    // Definición de los dos números pedidos en el reto
    let num1 = 15;
    let num2 = -5;

    // Llamadas a las funciones auxiliares
    let signoNum1 = evaluarSigno(num1);
    let signoNum2 = evaluarSigno(num2);
    let sumaResta = operacionesBasicas(num1, num2);
    let multiplicacion = multiplicarNumeros(num1, num2);

    // Salida mediante innerHTML estructurada
    document.getElementById("retoIntegrador").innerHTML = `
        <p><strong>Números de prueba:</strong> ${num1} y ${num2}</p>
        <ul>
            <li><strong>Evaluación de signos:</strong> El número ${num1} es <em>${signoNum1}</em> y el número ${num2} es <em>${signoNum2}</em>.</li>
            <li><strong>Suma y Resta:</strong> ${sumaResta}</li>
            <li><strong>Multiplicación:</strong> ${multiplicacion}</li>
        </ul>
    `;
}

// Iniciar el reto integrador
ejecutarCalculadora();