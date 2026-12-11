
const { performance } = require('perf_hooks');

// Generar tareas con consumo energetico estimado en Wh.
function generarTareas(cantidad) {
    const tareas = [];

    for (let i = 0; i < cantidad; i++) {
        tareas.push({
            id: `T-${i}`,
            proceso: 'lote_de_computo',
            consumoWh: Math.round(Math.random() * 10000) / 100
        });
    }

    return tareas;
}

// Planificador lineal: busca la tarea de menor consumo. O(n)
function extraerMenorConsumoLineal(tareas) {
    let indiceMin = 0;

    for (let i = 1; i < tareas.length; i++) {
        if (tareas[i].consumoWh < tareas[indiceMin].consumoWh) {
            indiceMin = i;
        }
    }

    return tareas.splice(indiceMin, 1)[0];
}

// Ejecutar la prueba con 20.000 tareas.
if (require.main === module) {
    const tareas = generarTareas(20000);
    let comparaciones = 0;

    const inicio = performance.now();

    while (tareas.length > 0) {
        comparaciones += tareas.length - 1;
        extraerMenorConsumoLineal(tareas);
    }

    const fin = performance.now();

    console.log('[Lineal] Tareas despachadas: 20000');
    console.log(`[Lineal] Despacho completo en ${(fin - inicio).toFixed(2)} ms`);
    console.log(`[Lineal] Comparaciones acumuladas: ${comparaciones}`);
}

// Exportar las funciones para el benchmark de Axel.
module.exports = {
    generarTareas,
    extraerMenorConsumoLineal
};
