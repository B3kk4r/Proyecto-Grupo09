# Proyecto Grupo 09 – Consolidación de la Unidad 2

**Universidad Nacional de Loja | Carrera de Computación | Estructura de Datos**

## 1. Descripción

Indexación Jerárquica e Inserción con GreenBST para Scraping Agrícola. El proyecto reúne un árbol AVL (GreenBST), algoritmos de ordenación multicriterio, búsqueda secuencial y binaria en arreglos y archivos JSONL, y estructuras MinHeap y MaxHeap para el manejo de registros agrícolas.

## 2. Requisitos

- Node.js 24.x recomendado (v24.21.0 registrado en el informe de métricas de ordenación). Validado en Windows con Node.js v24.19.0.
- Navegador web para visualizar el cuadro comparativo de búsqueda.
- Git, opcional para clonar el repositorio.

El código utiliza módulos ES y bibliotecas nativas de Node.js. La copia revisada no contiene `package.json` ni dependencias externas; no requiere `npm install` ni `node_modules`.

## 3. Obtención y ejecución desde cero

Descargar y descomprimir el ZIP del repositorio o ejecutar:

```bash
git clone https://github.com/B3kk4r/Proyecto-Grupo09.git
cd Proyecto-Grupo09
node -v
```

Todos los comandos siguientes se ejecutan desde la raíz del proyecto (la carpeta que contiene este README). Si se descargó un ZIP, abrir la terminal dentro de la carpeta descomprimida.

## 4. Estructura de carpetas

```text
Proyecto-Grupo09/
├── AA1_U2/
│   ├── src/                       # Ordenación, comparadores y generador de datos
│   ├── pruebas-validacion/        # Pruebas y demostración
│   └── pruebas-rendimiento/       # Benchmark y resultados JSON
├── AA2_U2/
│   ├── busquedaBinaria.js
│   ├── busquedaSecuencial.js
│   ├── archivoIndexado.js
│   ├── prepararDatosBusqueda.js
│   ├── pruebasBusquedaBinaria.js
│   ├── benchmarkBusqueda.js
│   ├── cuadroComparativo.html
│   ├── resultados-busqueda.json
│   ├── datos-busqueda/
│   └── BUSQUEDA_BINARIA.md
├── AA3_U2/
│   ├── src/heaps.js
│   ├── pruebas-validacion/        # Pruebas de Heaps e integración
│   └── matrizCasosPrueba.md
├── src/ArbolAVL/                  # GreenBST, nodos, búsqueda, eliminación y recorrido
├── pruebas-rendimiento/          # Directorio de la raíz
├── pruebas-validacion/           # Directorio de la raíz
└── README.md
```

Conservar los datos y resultados oficiales del proyecto. Excluir archivos ZIP locales y `node_modules` de la entrega.

## 5. AA1 – Ordenación

MergeSort y QuickSort ordenan por categoría ascendente, precio descendente, producto ascendente e ID ascendente como desempate.

**Pruebas:**

```bash
node AA1_U2/pruebas-validacion/pruebasOrdenacion.js
```

**Demostración:**

```bash
node AA1_U2/pruebas-validacion/demostracion.js
```

Muestra los primeros diez registros antes y después de ordenar 100.000 registros, tiempos y verificación del orden.

**Benchmark:**

```bash
node --expose-gc AA1_U2/pruebas-rendimiento/benchmark.js
```

Realiza 30 repeticiones por algoritmo y tamaño. Registra tiempos y memoria en `AA1_U2/pruebas-rendimiento/resultados/benchmark.json`. Puede tardar varios minutos.


**comparacionesOrdenacion:**

```bash
node AA1_U2/pruebas-rendimiento/comparacionesOrdenacion.js
```
Permite llevar un registro de las comparaciones realizadas sin tocar a ordenación.js y sin afectar a los resultados del benchmark. Solo envuelve el comparador con una función que suma cada llamada y devuelve el mismo resultado. Verifica que el resultado con contador sea idéntico al resultado sin contador, OK = SI.
## 6. AA2 – Búsqueda

La búsqueda binaria requiere registros ordenados ascendentemente por ID. Para archivos se utiliza un índice de posiciones en bytes.

**Pruebas:**

```bash
node AA2_U2/pruebasBusquedaBinaria.js
```

Durante la validación se corrigieron tres importaciones del archivo de pruebas para utilizar rutas relativas a su propia carpeta (`./`). No se modificaron los algoritmos.

**Generación opcional de datos:**

```bash
node AA2_U2/prepararDatosBusqueda.js
```

El script genera 1.000, 50.000 y 500.000 registros en `datos-busqueda/` en la raíz del proyecto, según su implementación actual. Los benchmarks generan sus propios datos temporales.

**Benchmark rápido y completo (ejecutar uno según la necesidad):**

```bash
node AA2_U2/benchmarkBusqueda.js --rapido
node AA2_U2/benchmarkBusqueda.js
```

El modo rápido solicita 20 consultas por tamaño; el completo solicita 1.000, excepto la búsqueda secuencial en archivo, limitada a 30 consultas exitosas. Ambos incluyen una consulta por combinación para ID ausente. Los resultados se guardan en `AA2_U2/resultados-busqueda.json`. El modo rápido sobrescribe el JSON, por lo que debe conservarse una copia de los resultados oficiales o regenerarse el benchmark completo antes de entregar.

**Demostración visual:** abrir `AA2_U2/cuadroComparativo.html` en un navegador y seleccionar `AA2_U2/resultados-busqueda.json` mediante el control de carga de archivos.

## 7. AA3 – Heaps e integración

Incluye estructuras MinHeap y MaxHeap implementadas sobre arreglos.

```bash
node --test AA3_U2/pruebas-validacion/pruebasHeaps.test.js
node --test AA3_U2/pruebas-validacion/matrizCasosPrueba.test.js
```

La matriz incluye casos de Heaps, ordenación y búsqueda. El benchmark específico de Heaps no está presente en la copia revisada: incorporar su comando y ubicación de resultados cuando se integre el archivo definitivo. No se incluye una demostración independiente de Heaps en esta copia.

## 8. Validación del proyecto

Pruebas realizadas en Windows con Node.js v24.19.0, sobre la rama de consolidación basada en el commit `84846b8`, después de corregir las importaciones de AA2.

| Componente | Correctas | Fallidas |
|---|---:|---:|
| Ordenación | 26 | 0 |
| Búsqueda | 13 | 0 |
| Heaps | 16 | 0 |
| Matriz de casos | 36 | 0 |
| Total de casos ejecutados (incluye casos relacionados) | 91 | 0 |

La demostración de ordenación conservó los 100.000 registros y verificó el orden correcto en ambos algoritmos: MergeSort (265,88 ms) y QuickSort (330,41 ms). Estos tiempos corresponden a una ejecución de demostración, no al benchmark oficial.

Pendiente: verificar los benchmarks en una copia independiente para no sobrescribir las métricas oficiales, integrar el comando de benchmark de Heaps cuando esté disponible y repetir la validación desde cero en otro ordenador físico. No se certifica todavía dicha validación externa.

## 9. Repositorio

https://github.com/B3kk4r/Proyecto-Grupo09

