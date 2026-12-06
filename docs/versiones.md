# Versiones congeladas

Cada versión es un tag anotado. Los tags no se mueven: para volver a una, se crea una rama desde ella.

| Tag | Commit | Qué incluye |
|---|---|---|
| `v1-identidad-naranja` | `2a36b0f` | Última versión con la identidad naranja, antes de la identidad v2. |
| `fase-a-identidad` | `757461a` | Fase A: identidad v2 completa (tokens de color, tipografía, logo, píldora de navegación, hero nuevo, notificaciones, botones y footer). |
| `fase-b-completa` | `d118cd7` | Fase B completa: identidad, contenido de Paz, formulario en pop-up, movimiento C2 y SEO (B3). **Versión a la que volver.** |

## Cómo volver a una versión

```bash
git checkout <tag>            # ver el código tal como estaba (HEAD desacoplado, solo lectura)
git switch -c <rama-nueva> <tag>   # para trabajar desde ahí: crear una rama a partir del tag
```

Ejemplo: `git switch -c arreglo-b fase-b-completa`.

No se commitea sobre el HEAD desacoplado: sin rama, esos commits se pierden. Los tags no se borran ni se fuerzan.

## Cifras de `fase-b-completa` (QA de B3)

| Medida | Resultado |
|---|---|
| Lighthouse mobile, performance (6 corridas) | 100, 98, 98, 97, 95 y 79 |
| Corrida de 79 | Arranque en frío, TBT 890 ms |
| Accesibilidad | 100 |
| Buenas prácticas | 100 |
| SEO | 100 |
| CLS | 0 |
| LCP | 1,5 s |
| JS inicial | 105,0 KB gzip |

Presupuestos vigentes: JS inicial ≤110 KB gzip, CLS 0, Performance ≥90, Accesibilidad ≥95, SEO ≥95.

> El mensaje del tag `fase-b-completa` no trae las cifras de Lighthouse (se creó antes de tenerlas a mano) y no se reescribe. Las cifras válidas son las de esta tabla.
