
const { ArbolBinarioBusqueda } = require('./lab09_bst');

// Recorrido Preorden: raiz, izquierda, derecha.
// Primero visita la raiz, luego recorre el subarbol izquierdo y finalmente el derecho.
// Se utiliza para clonar o serializar un arbol.
function preorden(nodo, salida = []) {
    // Si el nodo es null, significa que no hay mas elementos que recorrer.
    if (nodo === null) return salida;

    // Agrega la clave del nodo actual al arreglo de salida.
    salida.push(nodo.clave);

    // Recorre recursivamente el subarbol izquierdo.
    preorden(nodo.izq, salida);

    // Recorre recursivamente el subarbol derecho.
    preorden(nodo.der, salida);

    // Retorna el arreglo con las claves visitadas.
    return salida;
}

// Recorrido Inorden: izquierda, raiz, derecha.
// Primero visita el subarbol izquierdo, luego la raiz y finalmente el derecho.
// En un arbol binario de busqueda devuelve las claves ordenadas de menor a mayor.
function inorden(nodo, salida = []) {
    // Si el nodo es null, termina el recorrido de esa rama.
    if (nodo === null) return salida;

    // Recorre primero el subarbol izquierdo.
    inorden(nodo.izq, salida);

    // Agrega la clave del nodo actual al arreglo.
    salida.push(nodo.clave);

    // Recorre despues el subarbol derecho.
    inorden(nodo.der, salida);

    // Retorna el arreglo con las claves visitadas.
    return salida;
}

// Recorrido Postorden: izquierda, derecha, raiz.
// Primero visita el subarbol izquierdo, despues el derecho y al final la raiz.
// Se utiliza para liberar memoria o evaluar estructuras de abajo hacia arriba.
function postorden(nodo, salida = []) {
    // Si el nodo es null, termina el recorrido de esa rama.
    if (nodo === null) return salida;

    // Recorre primero el subarbol izquierdo.
    postorden(nodo.izq, salida);

    // Recorre despues el subarbol derecho.
    postorden(nodo.der, salida);

    // Agrega la clave del nodo actual al arreglo.
    salida.push(nodo.clave);

    // Retorna el arreglo con las claves visitadas.
    return salida;
}


// Postorden iterativo: izquierda, derecha, raiz.
// Utiliza una pila para evitar llamadas recursivas.
function postordenIterativo(nodo, salida = []) {
    if (nodo === null) return salida;

    const pila = [nodo];
    const auxiliar = [];

    while (pila.length > 0) {
        const actual = pila.pop();

        auxiliar.push(actual.clave);

        if (actual.izq !== null) {
            pila.push(actual.izq);
        }

        if (actual.der !== null) {
            pila.push(actual.der);
        }
    }

    while (auxiliar.length > 0) {
        salida.push(auxiliar.pop());
    }

    return salida;
}

// Exporta las cuatro funciones de recorrido.
module.exports = { preorden, inorden, postorden, postordenIterativo };

// Demostracion: solo se ejecuta cuando se ejecuta directamente
// con `node lab09_recorridos.js`.
// No se ejecuta cuando otro modulo utiliza require() para importar este archivo.
if (require.main === module) {

    // Crea una nueva instancia del arbol binario de busqueda.
    const arbol = new ArbolBinarioBusqueda();

    // Inserta siete claves en el arbol, cada una con su respectivo valor.
    for (const clave of [50, 30, 70, 20, 40, 60, 80]) {
        arbol.insertar(clave, 'paquete_' + clave);
    }

    // Ejecuta el recorrido Preorden y muestra las claves separadas por espacios.
    console.log('Preorden :', preorden(arbol.raiz).join(' '));

    // Ejecuta el recorrido Inorden y muestra las claves separadas por espacios.
    console.log('Inorden  :', inorden(arbol.raiz).join(' '));

    // Ejecuta el recorrido Postorden y muestra las claves separadas por espacios.
    console.log('Postorden:', postorden(arbol.raiz).join(' '));

    // Guarda en un arreglo las claves obtenidas mediante el recorrido Inorden.
    const claves = inorden(arbol.raiz);

    // Comprueba que cada clave sea menor que la siguiente.
    // La primera posicion no necesita comparacion porque no tiene anterior.
    const ordenado = claves.every((v, i) => i === 0 || claves[i - 1] < v);

    // Muestra si el recorrido Inorden produce correctamente una secuencia ordenada.
    console.log('El inorden produce la secuencia ordenada:', ordenado);

    // Validaciones adicionales de los recorridos.
    const assert = require('node:assert/strict');

    assert.deepEqual(preorden(arbol.raiz),
        [50, 30, 20, 40, 70, 60, 80]);

    assert.deepEqual(inorden(arbol.raiz),
        [20, 30, 40, 50, 60, 70, 80]);

    assert.deepEqual(postorden(arbol.raiz),
        [20, 40, 30, 60, 80, 70, 50]);

    assert.ok(ordenado);

    // Comparacion del postorden recursivo e iterativo.
    assert.deepEqual(
        postorden(arbol.raiz),
        postordenIterativo(arbol.raiz)
    );

    console.log('Postorden iterativo:',
        postordenIterativo(arbol.raiz).join(' '));

    // Validacion de un arbol vacio.
    const vacio = new ArbolBinarioBusqueda();

    assert.deepEqual(preorden(vacio.raiz), []);
    assert.deepEqual(inorden(vacio.raiz), []);
    assert.deepEqual(postorden(vacio.raiz), []);
    assert.deepEqual(postordenIterativo(vacio.raiz), []);

    console.log('Validacion de recorridos: OK');
    console.log('Postorden recursivo e iterativo coinciden: OK');
    console.log('Validacion de arbol vacio: OK');

}
