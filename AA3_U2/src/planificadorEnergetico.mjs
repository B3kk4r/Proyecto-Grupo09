
import moduloHeap from '../../APE08_U2/lab08_min_heap.js';

const { MinHeapEnergetico } = moduloHeap;

// Planificador energetico integrado al proyecto ABPr U2.
export class PlanificadorEnergetico {

    constructor() {
        this.cola = new MinHeapEnergetico();
    }

    agregarTarea(tarea) {
        this.cola.insertar(tarea);
    }

    despacharTarea() {
        return this.cola.extraerMinimo();
    }

    tareasPendientes() {
        return this.cola.tamano;
    }

    estaVacio() {
        return this.cola.tamano === 0;
    }
}
