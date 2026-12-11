const { performance } = require('perf_hooks');
const assert = require('node:assert/strict');

const {
    generarTareas,
    extraerMenorConsumoLineal
} = require('./lab08_planificador_lineal');

const {
    MinHeapEnergetico
} = require('./lab08_min_heap');

// Medir el rendimiento del planificador lineal
function medirLineal(lote) {
    const inicio = performance.now();
    const tareas = [...lote];

    let comparaciones = 0;
    let energiaDespachada = 0;
    let despachadas = 0;

    while (tareas.length > 0) {
        comparaciones += tareas.length - 1;

        const tarea = extraerMenorConsumoLineal(tareas);

        energiaDespachada += tarea.consumoWh;
        despachadas++;
    }

    const fin = performance.now();

    return {
        tiempo: fin - inicio,
        comparaciones,
        energiaDespachada,
        despachadas
    };
}

// Medir el rendimiento del Min-Heap
function medirHeap(lote) {
    const inicio = performance.now();
    const heap = new MinHeapEnergetico();

    let energiaDespachada = 0;
    let despachadas = 0;

    for (const tarea of lote) {
        heap.insertar(tarea);
    }

    while (heap.tamano > 0) {
        const tarea = heap.extraerMinimo();

        energiaDespachada += tarea.consumoWh;
        despachadas++;
    }

    const fin = performance.now();

    return {
        tiempo: fin - inicio,
        comparaciones: heap.comparaciones,
        energiaDespachada,
        despachadas
    };
}

// Comparar ambos planificadores
function ejecutarBenchmark() {
    const cantidades = [1000, 5000, 20000];
    const resultados = [];

    console.log('====================================');
    console.log('APE 08 - GRUPO 09');
    console.log('BENCHMARK DE PLANIFICADORES');
    console.log('====================================');

    for (const n of cantidades) {

        // Utilizar el mismo lote para ambos algoritmos
        const lote = generarTareas(n);

        const lineal = medirLineal(lote);
        const heap = medirHeap(lote);

        const reduccionComparaciones =
            (1 - heap.comparaciones /
                lineal.comparaciones) * 100;

        const aceleracion =
            lineal.tiempo / heap.tiempo;

        const energiaIgual = Math.abs(
            lineal.energiaDespachada -
            heap.energiaDespachada
        ) < 0.000001;

        // Validar los resultados
        assert.equal(lineal.despachadas, n);
        assert.equal(heap.despachadas, n);
        assert.equal(energiaIgual, true);
        assert.equal(
            lineal.comparaciones,
            n * (n - 1) / 2
        );

        console.log('\nCantidad de tareas:', n);

        console.log('\nPLANIFICADOR LINEAL');
        console.log('Tareas despachadas:', lineal.despachadas);
        console.log('Tiempo:', lineal.tiempo.toFixed(2), 'ms');
        console.log('Comparaciones:', lineal.comparaciones);
        console.log('Energia:', lineal.energiaDespachada.toFixed(2), 'Wh');

        console.log('\nPLANIFICADOR MIN-HEAP');
        console.log('Tareas despachadas:', heap.despachadas);
        console.log('Tiempo:', heap.tiempo.toFixed(2), 'ms');
        console.log('Comparaciones:', heap.comparaciones);
        console.log('Energia:', heap.energiaDespachada.toFixed(2), 'Wh');

        console.log('\nCOMPARACION');
        console.log('Reduccion de comparaciones:',
            reduccionComparaciones.toFixed(2) + '%');

        console.log('Factor de aceleracion:',
            aceleracion.toFixed(2) + 'x');

        console.log('Energia equivalente:', energiaIgual);
        console.log('Validacion: correcta');

        resultados.push({
            Tareas: n,
            'Lineal (ms)': lineal.tiempo.toFixed(2),
            'Heap (ms)': heap.tiempo.toFixed(2),
            'Comp. Lineal': lineal.comparaciones,
            'Comp. Heap': heap.comparaciones,
            'Energia (Wh)': heap.energiaDespachada.toFixed(2),
            'Reduccion (%)': reduccionComparaciones.toFixed(2),
            'Aceleracion': aceleracion.toFixed(2) + 'x'
        });
    }

    console.log('\nCUADRO COMPARATIVO DE RENDIMIENTO');
    console.table(resultados);

    console.log('\nTodas las validaciones fueron correctas.');
}

if (require.main === module) {
    ejecutarBenchmark();
}

module.exports = {
    medirLineal,
    medirHeap,
    ejecutarBenchmark
};
