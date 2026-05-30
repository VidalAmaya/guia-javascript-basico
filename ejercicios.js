// ==========================================
// GUÍA DE EJERCICIOS BÁSICOS DE JAVASCRIPT
// ==========================================
// 🧩 Ejercicio 01: Mi primera presentación
// Temas: variables let const console.log
console.log("--- Ejercicio 01 ---");
// Declara tus variables aquí
const nombre = 'Ana';
let edad = 22;
// Imprime el mensaje de presentación
console.log(`Hola, mi nombre es ${nombre} y tengo ${edad} años.`);

// Ejercicio 02: Calculadora de precio con descuento
// Temas: variables const operaciones aritméticas
console.log("\n--- Ejercicio 02 ---");

const precioOriginal = 150;
const descuento = 20; // porcentaje

// Calcula el monto del descuento
const montoDescuento = (precioOriginal * descuento) / 100;

// Calcula el precio final
const precioFinal = precioOriginal - montoDescuento;

console.log(`Precio original: $${precioOriginal}`);
console.log(`Descuento (${descuento}%): $${montoDescuento}`);
console.log(`Precio final: $${precioFinal}`);

// Ejercicio 03: ¿Es mayor de edad?
// Temas: if else comparación
console.log("\n--- Ejercicio 03 ---");

let edadPersona = 16; // Cambia este valor para probar (ej. 20)

if (edadPersona >= 18) {
  console.log('La persona es mayor de edad.');
} else {
  console.log('La persona es menor de edad.');
}
// Ejercicio 04: Clasificador de notas
// Temas: if else if else
console.log("\n--- Ejercicio 04 ---");

let nota = 7; // Cambia a 10 o 3 para probar otras salidas

if (nota >= 9) {
  console.log('Excelente');
} else if (nota >= 7) {
  console.log('Bueno');
} else if (nota >= 5) {
  console.log('Regular');
} else {
  console.log('Reprobado');
}

// Ejercicio 05: Día de la semana
// Temas: switch
console.log("\n--- Ejercicio 05 ---");

let dia = 3; // Cambia a 7 o 9 para probar otras salidas

switch (dia) {
  case 1:
    console.log('Lunes');
    break;
  case 2:
    console.log('Martes');
    break;
  case 3:
    console.log('Miércoles');
    break;
  case 4:
    console.log('Jueves');
    break;
  case 5:
    console.log('Viernes');
    break;
  case 6:
    console.log('Sábado');
    break;
  case 7:
    console.log('Domingo');
    break;
  default:
    console.log('Día inválido');
}

// Ejercicio 06: Contando hasta 10
// Temas: for
console.log("\n--- Ejercicio 06 ---");


for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// Ejercicio 07: Suma acumulada
// Temas: for acumulador
console.log("\n--- Ejercicio 07 ---");

let suma = 0;
for (let i = 1; i <= 100; i++) {
  suma += i; // También es válido: suma = suma + i;
}
console.log(`La suma de 1 a 100 es: ${suma}`);

// Ejercicio 08: Cuenta regresiva
// Temas: while
console.log("\n--- Ejercicio 08 ---");

let contador = 5;
while (contador > 0) {
  console.log(contador);
  contador--; // También es válido: contador = contador - 1;
}
console.log('¡Despegue!');

// Ejercicio 09: Números pares e impares
// Temas: for if / else
console.log("\n--- Ejercicio 09 ---");

for (let i = 1; i <= 15; i++) {
  if (i % 2 === 0) {
    console.log(`${i} - par`);
  } else {
    console.log(`${i} - impar`);
  }
}

// Ejercicio 10: Tabla de multiplicar
// Temas: for const
console.log("\n--- Ejercicio 10 ---");

const numero = 7;
console.log(`--- Tabla del ${numero} ---`);

for (let i = 1; i <= 10; i++) {
  const resultado = numero * i;
  console.log(`${numero} x ${i} = ${resultado}`);
}