\# Cuadro Comparativo de Rendimiento U2 – APE 08



\## Grupo 09 – Planificación energética de tareas



\### Resultados experimentales



| Tareas | Lineal (ms) | Min-Heap (ms) | Comparaciones lineal | Comparaciones Heap | Energía estimada (Wh) | Reducción | Aceleración |

|---:|---:|---:|---:|---:|---:|---:|---:|

| 1000 | 5.57 | 2.35 | 499500 | 17234 | 50054.94 | 96.55% | 2.37x |

| 5000 | 36.10 | 4.57 | 12497500 | 109759 | 249757.12 | 99.12% | 7.89x |

| 20000 | 720.52 | 15.53 | 199990000 | 518716 | 994902.03 | 99.74% | 46.39x |



\### Comparación de complejidades



| Operación | Planificador lineal | Min-Heap |

|---|---|---|

| Extracción de una tarea | O(n) | O(log n) |

| Despacho del lote completo | O(n²) | O(n log n) |



\### Análisis de resultados



Con 20.000 tareas, el Min-Heap redujo las comparaciones de 199.990.000 a 518.716, obteniendo una reducción del 99,74 % y una aceleración de 46,39 veces respecto al planificador lineal.



Ambos planificadores utilizaron los mismos lotes de tareas y despacharon la misma energía total estimada. La mejora se encuentra en la reducción del trabajo computacional necesario para seleccionar las tareas.



\### Validación



\- Inserción correcta.

\- Extracción del mínimo correcta.

\- Cumplimiento de la propiedad de orden.

\- Manejo de elementos duplicados.

\- Manejo del Heap vacío.

\- Equivalencia de la energía estimada.

\- Todas las validaciones ejecutadas correctamente.



\### Evidencias



\- Pull Request #23: Planificador lineal.

\- Pull Request #24: Min-Heap energético.

\- Pull Request #25: Benchmark comparativo.



Fuente: ejecución experimental del APE 08 realizada el 11 de diciembre de 2026.

