// Nodo con una clave y su informacion asociada
class NodoBST {
    constructor(clave, dato) {
        Object.assign(this, { clave, dato, izq: null, der: null });
    }
}
