# Sistema visual de Mario PC

Lo usan la web (este repo) y la app del taller (`mario-pc-app`). Este archivo describe lo que ya existe, para que los cambios futuros sigan el mismo sistema. Los valores en código están en `site.css` (tema oscuro), `theme.css` (tema claro) y, en la app, en `web/app.css`.

## Identidad

- Servicio técnico de un solo técnico, en Cosquín (valle de Punilla, Córdoba). La web es Mario hablando con un vecino, no una empresa.
- Directo y práctico: precio claro, WhatsApp a mano, sin vueltas.
- Con humor: los easter eggs (tarjeta rota, rickroll, consola, bug que se asoma, Pelusa con su escáner de mentirita, flashbang del modo claro, modo 2002) son parte de la marca. Nunca tapan una acción real.

## Colores

| Token | Oscuro (por defecto) | Claro | Uso |
|---|---|---|---|
| `--bg` | `#080a09` | `#f5f7f6` | Fondo |
| `--bg-alt` | `#0d100e` | `#eff2f1` | Bandas alternadas |
| `--surface` | `#151a17` | `#ffffff` | Tarjetas y formularios |
| `--white` | `#e8edeb` | `#101412` | Texto principal |
| `--muted` | `#7b8e85` | `#54635c` | Texto secundario |
| `--green` | `#1ddd65` | `#087035` | Acento principal: títulos destacados, WhatsApp, foco |
| `--green-fill` | `#1ddd65` | `#1ddd65` | Botón principal, con texto `#030804` |
| `--gold` | `#f2e92c` | `#6b6606` | Segundo acento: precios y datos de la home |
| `--gold-fill` | `#f2e92c` | `#f2e92c` | Etiqueta "Recomendado", con texto `#080a09` |
| `--red` | `#ff9a9a` | `#b42318` | Solo para "cerrado" y la tarjeta rota |

- **Paleta golden ratio** (diciembre 2026). Todo sale de la proporción áurea (φ = 1,618):
  - **Tonos:** el dorado es el verde girado 137,5° (el ángulo áureo). Siguiendo el giro salen violeta `#d286f9`, celeste `#42c4f0` y rosa `#f986ba`: quedan de reserva (Instagram, easter eggs, categorías), no van en la web por ahora.
  - **Grises:** cada escalón es 1,618 veces más claro (oscuro) o más oscuro (claro) que el anterior.
  - **Cuánto de cada uno:** 61,8% fondos, 23,6% tarjetas y texto, 14,6% acento, y ese acento partido otra vez: 9% verde, 5,6% dorado.
- El verde sigue mandando: la palabra destacada del título, el botón de WhatsApp y el foco. El dorado solo va en precios, los números del hero y la etiqueta "Recomendado". Nada más.
- Todos los pares de texto pasan WCAG AA en los dos temas (el gris más justo es 5.08:1; el dorado del modo claro, 5.28:1).
- En el modo 2002 `--gold` vale lo mismo que `--green` (azul marino), así que ahí no hay segundo acento.

## Tipografía

- **Bebas Neue**, en mayúsculas: títulos (`.display`) y precios. Es la voz fuerte de la marca.
- **DM Sans**: texto corrido, botones y etiquetas de formulario. Los botones van en minúscula normal, peso 600.
- **Space Mono**: solo para datos (horarios, "Desde", fechas, minutos de lectura) y para la estética de consola de los easter eggs.
- Los títulos nunca van en cursiva. El énfasis se marca en verde (`.green` o `<em>` sin cursiva).

## Composición

- Ancho máximo de 1180 px, márgenes laterales de 20 px y bandas de 96 px (72 px en el celular).
- Bordes de 3 px en botones y de 6 px en tarjetas. Nada en forma de píldora, salvo los botones redondos flotantes.
- Las sombras se reemplazan por un anillo de 1 px (`--ring`). La única sombra con brillo es la del WhatsApp flotante.
- El grano (`.grain`) es la única textura. No se usan grillas de puntos ni fondos con líneas.
- La cinta ondulada verde con texto que corre es el motivo de la home: separa las secciones.

## Movimiento

- Hover y presión (`scale: 0.96`) en botones, más el texto de la cinta.
- Nada late para siempre: el pin del mapa hace 3 pulsos al aparecer.
- Todo respeta `prefers-reduced-motion`.

## Voz

- Primera persona, español rioplatense: "Arreglo tu compu", "Te paso el precio", "Escribime".
- Las preguntas se escriben como las haría un cliente: "¿Pierdo mis archivos si cambio el disco?", y no "¿Se pierden los datos?".
- Sin guiones largos (—). En su lugar van punto, coma, dos puntos o "·" en los títulos.
- Solo datos reales: los precios, las reseñas y los números de la home los confirma Mario.

## Modo 2002

Es la única excepción a todo lo de arriba, y a propósito: con el botón 2002 el sitio pasa a estética Windows 98 (grises con bisel, azul marino, Verdana y Arial Black, cero bordes redondeados). Sus reglas propias están en `RETRO.md`. Lo que no cambia: el WhatsApp sigue a mano, los datos siguen siendo reales y la voz sigue siendo la de Mario.
