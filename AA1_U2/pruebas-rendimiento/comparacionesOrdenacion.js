// Conteo de comparaciones con MergeSort y QuickSort.
//
// Se ejecuta APARTE del benchmark de tiempos (benchmark.js), para que el contador
// no altere los milisegundos medidos. Solo envuelve el
// comparador con una funcion que cuenta cuantas veces es llamado.


import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

import { generarDataset } from '../src/generarDataset.js';
import { mergeSort, quickSort } from '../src/ordenación.js'; 
import { crearComparador } from '../src/comparadores.js';

const TAMANOS = [1000, 10000, 100000, 500000];
const REPS_QUICKSORT = 30; // QuickSort usa pivote aleatorio, su conteo varia entre ejecuciones

const comparadorBase = crearComparador();

// Envuelve un comparador y cuenta sus llamadas. No cambia el resultado que devuelve.
function crearContador(comparador) {
    let llamadas = 0;
    const contado = (a, b) => {
        llamadas++;
        return comparador(a, b);
    };
    return { comparador: contado, total: () => llamadas };
}

// Ejecuta un algoritmo con el contador y devuelve { resultado, comparaciones }.
function contar(algoritmo, datos) {
    const contador = crearContador(comparadorBase);
    const resultado = algoritmo(datos, contador.comparador);
    return { resultado, comparaciones: contador.total() };
}

function mediana(valores) {
    const ordenados = mergeSort(valores); // se reutiliza el MergeSort del proyecto
    return ordenados[Math.floor(ordenados.length / 2)];
}

// El resultado con contador debe ser identico al resultado sin contador.
// El id desempata, por lo que el orden correcto es unico.
function mismoOrden(a, b) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) if (a[i].id !== b[i].id) return false;
    return true;
}

const filas = [];

for (const n of TAMANOS) {
    const datos = generarDataset(n);
    const nLog2n = n * Math.log2(n);

    const algoritmos = [
        { nombre: 'MergeSort', funcion: mergeSort, repeticiones: 1 }, // mismo dato, mismo conteo
        { nombre: 'QuickSort', funcion: quickSort, repeticiones: REPS_QUICKSORT }
    ];

    for (const { nombre, funcion, repeticiones } of algoritmos) {
        const conteos = [];
        let verificado = true;

        for (let r = 0; r < repeticiones; r++) {
            const { resultado, comparaciones } = contar(funcion, datos);
            conteos.push(comparaciones);

            if (r === 0) {
                const sinContador = funcion(datos, comparadorBase);
                verificado = mismoOrden(resultado, sinContador);
            }
        }

        const mediaComparaciones = mediana(conteos);
        filas.push({
            Registros: n,
            Algoritmo: nombre,
            Repeticiones: repeticiones,
            Comparaciones: mediaComparaciones,
            'n*log2(n)': Math.round(nLog2n),
            'Comparaciones/(n*log2 n)': Number((mediaComparaciones / nLog2n).toFixed(3)),
            Minimo: Math.min(...conteos),
            Maximo: Math.max(...conteos),
            OK: verificado ? 'SI' : 'NO'
        });
    }
}

console.table(filas);
console.log('Comparaciones = veces que se llamo al comparador (mediana de las repeticiones).');

const carpeta = join(dirname(fileURLToPath(import.meta.url)), 'resultados');
mkdirSync(carpeta, { recursive: true });
writeFileSync(
    join(carpeta, 'comparaciones-ordenacion.json'),
    JSON.stringify({ generado: new Date().toISOString(), node: process.version, filas }, null, 2)
);
console.log('Resultados guardados en pruebas-rendimiento/resultados/comparaciones-ordenacion.json');