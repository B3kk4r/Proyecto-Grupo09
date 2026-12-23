// PRUEBA DE RENDIMIENTO DEL HEAP (AA3_U2)
// Mide insercion, extraccion y construccion de MinHeap y MaxHeap
// con varios tamanos. Cada medicion se repite REPS veces y se reporta
// la mediana (valor central superior, igual que en AA1_U2).
//
// Uso (desde la raiz del proyecto):
//   node --expose-gc AA3_U2/pruebas-rendimiento/benchmarkHeaps.js
//   npm run benchmark:heaps

import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

import { MinHeap, MaxHeap } from '../src/heaps.js';

// Configuracion del benchmark.
const TAMANIOS = [1000, 10000, 100000, 500000];
const REPS = 30;
const SEMILLA = 2026;

// Generador pseudoaleatorio con semilla (mulberry32) para repetir los datos.
function crearAleatorio(semilla) {
    let estado = semilla >>> 0;

    return function () {
        estado = (estado + 0x6D2B79F5) >>> 0;
        let t = estado;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

// Crea n productos con precio entre 0.50 y 50.00 (dos decimales).
function generarProductos(n, semilla) {
    const aleatorio = crearAleatorio(semilla);
    const productos = new Array(n);

    for (let i = 0; i < n; i++) {
        productos[i] = {
            id: i + 1,
            precio: Math.round((0.5 + aleatorio() * 49.5) * 100) / 100
        };
    }

    return productos;
}

const compararPrecios = (a, b) => a.precio - b.precio;

// Mediana: valor central superior. Se ordena con el Min-Heap del proyecto
// (sin usar el metodo nativo sort()).
function mediana(valores) {
    const heap = new MinHeap();
    heap.construir(valores);

    const cantidad = valores.length;
    let valor = null;

    for (let i = 0; i <= Math.floor(cantidad / 2); i++) {
        valor = heap.extraerRaiz();
    }

    return valor;
}

function crearHeap(tipo) {
    return tipo === 'min' ? new MinHeap(compararPrecios) : new MaxHeap(compararPrecios);
}

// Mide tiempo (ms) y diferencia de memoria heapUsed de una funcion.
function medir(fn) {
    if (global.gc) {
        global.gc();
    }

    const antes = process.memoryUsage().heapUsed;
    const t0 = process.hrtime.bigint();

    const resultado = fn();

    const t1 = process.hrtime.bigint();
    const despues = process.memoryUsage().heapUsed;

    return {
        resultado,
        ms: Number(t1 - t0) / 1e6,
        deltaMB: (despues - antes) / 1048576,
        finalMB: despues / 1048576
    };
}

// Verifica que una secuencia extraida este en el orden esperado.
function extraccionOrdenada(extraidos, tipo) {
    for (let i = 1; i < extraidos.length; i++) {
        const c = compararPrecios(extraidos[i - 1], extraidos[i]);

        if (tipo === 'min' ? c > 0 : c < 0) {
            return false;
        }
    }

    return true;
}

// Cuenta comparaciones de cada operacion (corrida aparte, sin medir tiempo).
function contarComparaciones(productos, tipo) {
    let contador = 0;
    const comparador = (a, b) => {
        contador++;
        return a.precio - b.precio;
    };
    const nuevo = () => (tipo === 'min' ? new MinHeap(comparador) : new MaxHeap(comparador));

    // Insercion uno a uno.
    let heap = nuevo();
    contador = 0;
    for (const p of productos) {
        heap.insertar(p);
    }
    const insertar = contador;

    // Extraccion total.
    contador = 0;
    while (!heap.estaVacio()) {
        heap.extraerRaiz();
    }
    const extraer = contador;

    // Construccion en O(n).
    heap = nuevo();
    contador = 0;
    heap.construir(productos);
    const construir = contador;

    return { insertar, extraer, construir };
}

if (!global.gc) {
    console.warn('AVISO: ejecute con --expose-gc para obtener mediciones de memoria mas estables.\n');
}

const filas = [];

console.log('Heap | Operacion          | N       | Tiempo (ms) | us/elem | Delta heap (MB) | Comparaciones | OK');
console.log('-----|--------------------|---------|-------------|---------|-----------------|---------------|----');

for (const n of TAMANIOS) {
    const productos = generarProductos(n, SEMILLA);

    for (const tipo of ['min', 'max']) {
        const comparaciones = contarComparaciones(productos, tipo);

        // Calentamiento del motor JIT.
        {
            const h = crearHeap(tipo);
            const muestra = productos.slice(0, Math.min(n, 5000));
            for (const p of muestra) h.insertar(p);
            while (!h.estaVacio()) h.extraerRaiz();
            h.construir(muestra);
        }

        const operaciones = {
            'insertar (n veces)': { ms: [], delta: [], final: [], ok: true },
            'extraer (n veces)': { ms: [], delta: [], final: [], ok: true },
            'construir': { ms: [], delta: [], final: [], ok: true }
        };

        for (let r = 0; r < REPS; r++) {
            // 1) Insertar n elementos uno a uno.
            let heap = crearHeap(tipo);
            let m = medir(() => {
                for (let i = 0; i < n; i++) heap.insertar(productos[i]);
            });
            operaciones['insertar (n veces)'].ms.push(m.ms);
            operaciones['insertar (n veces)'].delta.push(m.deltaMB);
            operaciones['insertar (n veces)'].final.push(m.finalMB);
            operaciones['insertar (n veces)'].ok &&=
                heap.obtenerCantidad() === n && heap.esValido();

            // 2) Extraer los n elementos (el heap ya esta construido, fuera del tiempo).
            heap = crearHeap(tipo);
            heap.construir(productos);
            m = medir(() => {
                const salida = new Array(n);
                for (let i = 0; i < n; i++) salida[i] = heap.extraerRaiz();
                return salida;
            });
            operaciones['extraer (n veces)'].ms.push(m.ms);
            operaciones['extraer (n veces)'].delta.push(m.deltaMB);
            operaciones['extraer (n veces)'].final.push(m.finalMB);
            operaciones['extraer (n veces)'].ok &&=
                m.resultado.length === n &&
                heap.estaVacio() &&
                extraccionOrdenada(m.resultado, tipo);

            // 3) Construir desde un arreglo en O(n).
            heap = crearHeap(tipo);
            m = medir(() => heap.construir(productos));
            operaciones['construir'].ms.push(m.ms);
            operaciones['construir'].delta.push(m.deltaMB);
            operaciones['construir'].final.push(m.finalMB);
            operaciones['construir'].ok &&=
                heap.obtenerCantidad() === n && heap.esValido();
        }

        for (const [nombre, datos] of Object.entries(operaciones)) {
            const clave = nombre.startsWith('insertar') ? 'insertar'
                : nombre.startsWith('extraer') ? 'extraer' : 'construir';

            const fila = {
                heap: tipo === 'min' ? 'MinHeap' : 'MaxHeap',
                operacion: clave,
                n,
                ms: mediana(datos.ms),
                usPorElemento: (mediana(datos.ms) * 1000) / n,
                deltaMB: mediana(datos.delta),
                finalMB: mediana(datos.final),
                comparaciones: comparaciones[clave],
                comparacionesPorElemento: comparaciones[clave] / n,
                ok: datos.ok
            };

            filas.push(fila);

            console.log(
                `${fila.heap.padEnd(4).slice(0, 4)} | ` +
                `${nombre.padEnd(18)} | ` +
                `${String(n).padEnd(7)} | ` +
                `${fila.ms.toFixed(4).padStart(11)} | ` +
                `${fila.usPorElemento.toFixed(3).padStart(7)} | ` +
                `${fila.deltaMB.toFixed(2).padStart(15)} | ` +
                `${String(fila.comparaciones).padStart(13)} | ` +
                `${fila.ok ? 'SI' : 'NO'}`
            );
        }
    }
}

// Guardar resultados.
const directorio = dirname(fileURLToPath(import.meta.url));
const carpetaResultados = join(directorio, 'resultados');
mkdirSync(carpetaResultados, { recursive: true });

writeFileSync(
    join(carpetaResultados, 'benchmarkHeaps.json'),
    JSON.stringify({
        node: process.version,
        plataforma: process.platform,
        generadoEn: new Date().toISOString(),
        repeticiones: REPS,
        semilla: SEMILLA,
        tamanios: TAMANIOS,
        datos: 'productos {id, precio}; precio aleatorio con semilla entre 0.50 y 50.00',
        filas
    }, null, 2),
    'utf8'
);

console.log('\nResultados guardados en AA3_U2/pruebas-rendimiento/resultados/benchmarkHeaps.json');
