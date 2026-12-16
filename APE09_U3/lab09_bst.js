// Nodo con una clave y su informacion asociada
class NodoBST {
    constructor(clave, dato) {
        Object.assign(this, { clave, dato, izq: null, der: null });
    }
}

class ArbolBinarioBusqueda {
    constructor() {
        this.raiz = null;
        this.comparaciones = 0;
    }

    // Inserta una clave con su dato asociado manteniendo izq < clave < der
    insertar(clave, dato) {
        const nuevo = new NodoBST(clave, dato);

        if (this.raiz === null) {
            this.raiz = nuevo;
            return;
        }

        let actual = this.raiz;
        while (true) {
            this.comparaciones += 1;

            if (clave === actual.clave) {
                actual.dato = dato;
                return;
            }

            if (clave < actual.clave) {
                if (actual.izq === null) {
                    actual.izq = nuevo;
                    return;
                }
                actual = actual.izq;
            } else {
                if (actual.der === null) {
                    actual.der = nuevo;
                    return;
                }
                actual = actual.der;
            }
        }
    }

    // Busca una clave y devuelve { dato, pasos } con los nodos visitados
    buscar(clave) {
        let actual = this.raiz;
        let pasos = 0;

        while (actual !== null) {
            pasos += 1;
            if (clave === actual.clave) {
                return { dato: actual.dato, pasos };
            }
            actual = clave < actual.clave ? actual.izq : actual.der;
        }

        return { dato: null, pasos };
    }

    // Calcula la altura del arbol medida en niveles (0 si esta vacio)
    altura(nodo = this.raiz) {
        if (nodo === null) return 0;

        let niveles = 0;
        let cola = [nodo];

        while (cola.length > 0) {
            niveles += 1;
            const siguienteNivel = [];

            for (const actual of cola) {
                if (actual.izq !== null) siguienteNivel.push(actual.izq);
                if (actual.der !== null) siguienteNivel.push(actual.der);
            }

            cola = siguienteNivel;
        }

        return niveles;
    }
}

module.exports = { NodoBST, ArbolBinarioBusqueda };

// Bloque de Verificación de Pruebas
if (require.main === module) {
    const arbol = new ArbolBinarioBusqueda();
    console.log('Altura arbol vacio:', arbol.altura());

    const claves = [50, 30, 70, 20, 40, 60, 80];
    for (const clave of claves) {
        arbol.insertar(clave, 'paquete_' + clave);
    }

    console.log('Claves insertadas :', claves.join(' '));
    console.log('Altura del BST    :', arbol.altura());
    console.log('Comparaciones     :', arbol.comparaciones);
    console.log('Buscar clave 40   :', arbol.buscar(40));
    console.log('Buscar clave 99   :', arbol.buscar(99));
}