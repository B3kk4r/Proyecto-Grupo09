const { ArbolBinarioBusqueda } = require('../lab09_bst');

// Se busca las claves de 1 a n, que son las que se insertaron. 
// Se reporta la altura del árbol y el número de pasos para encontrar la clave n.
function construir(claves) {
    const arbol = new ArbolBinarioBusqueda();
    for (const c of claves) arbol.insertar(c, null);
    return arbol;
}

// Se construye un árbol con n claves ordenadas y otro con las mismas claves en orden aleatorio.
const n = 4000;
const ordenadas = Array.from({ length: n }, (_, i) => i + 1);

// Mezcla de Fisher-Yates: mismas claves, orden de insercion aleatorio
const mezcladas = [...ordenadas];
for (let i = mezcladas.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [mezcladas[i], mezcladas[j]] = [mezcladas[j], mezcladas[i]];
}
// Se construye un árbol con las claves ordenadas y otro con las mezcladas, y se busca la clave n en ambos.
for (const [etiqueta, claves] of [['Aleatorio', mezcladas], ['Ya ordenado', ordenadas]]) {
    const arbol = construir(claves);
    const r = arbol.buscar(n);
    console.log(`${etiqueta.padEnd(12)} | altura: ${String(arbol.altura()).padStart(5)}` +
                ` | pasos para buscar ${n}: ${String(r.pasos).padStart(5)}`);
}
// Cota del caso promedio: log2(n)
console.log(`Cota del caso promedio: log2(${n}) = ${Math.log2(n).toFixed(2)}`);
