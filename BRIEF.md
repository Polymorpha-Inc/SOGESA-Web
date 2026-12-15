# Brief del proyecto — Sitio web SOGESA

PM / auditor de calidad: Claude (orquestador). Cliente interno: Kevin Hernández (Operaciones/Logística, Bodega San Pedro Sula).

## La empresa (hechos verificados — NO inventar otros)
- Nombre: **SOGESA — Sociedad General de Aceros, S.A.**
- Qué hace (texto oficial de su Facebook): "SOGESA es una empresa dedicada a la comercialización, promoción, distribución, importación y exportación de materiales de construcción en su totalidad."
- Ubicación: San Pedro Sula, Honduras (tiene bodega y flota propia de camiones de reparto).
- Teléfono: **2544-0999** (Honduras, +504)
- Correo: **sikaffy93@gmail.com**
- Sitio: sogesahn.com
- Facebook: https://www.facebook.com/profile.php?id=100038339115752 (3.3K seguidores)
- WhatsApp: tienen botón de WhatsApp en Facebook pero el número no es visible. Usar `https://wa.me/50425440999` como PROVISIONAL y dejar un comentario `<!-- TODO: confirmar número de WhatsApp -->`.
- Eslogan (portada de Facebook): **"URBANIZAMOS EL PAÍS — UNA TONELADA A LA VEZ"**
- Cierre típico de sus posts: "Encuentra los materiales que necesitas para tus proyectos en SOGESA. ¡Cotiza con nosotros!"

## Productos vistos en sus publicaciones
- Varillas corrugadas (de acero, para refuerzo de concreto)
- Alambre galvanizado (resistencia: base de acero; protección: recubrimiento de zinc contra óxido; versatilidad: cercados, amarres, trabajos de construcción)
- Alambre de púas (delimitar terrenos, reforzar cercados, barreras de protección)
- Tubo redondo negro (múltiples aplicaciones: herrería, fabricación, estructuras metálicas)
- Perfiles ángulo
- Material estructural / vigas (acero estructural, también como elemento de diseño)
- Posts de tendencia: "¿Por qué el acero está tan presente este 2026?", "Se integra a la perfección con otros materiales como madera, vidrio, concreto y más".
Se puede agregar de forma genérica "y más materiales de construcción" pero NO inventar marcas, precios, años de fundación, número de clientes, sucursales ni certificaciones.

## Público
Constructoras, contratistas, maestros de obra, ferreterías, herreros/talleres de estructura metálica, arquitectos y particulares que construyen en Honduras. Quieren: disponibilidad, buen precio, cotización rápida (WhatsApp), entrega a obra.

## Identidad visual
Fuentes de referencia: logos oficiales (ya usados en el portal interno de Diésel) + publicaciones de Facebook.
- **Azul SOGESA** `#23398A` (primario institucional)
- **Azul acero** `#004080` (color del logo)
- **Grafito** `#1D1D1D`
- **Azul vivo redes** ~`#0A7CD6` y **cian acento** ~`#22B8F0` (las piezas de Facebook usan fondo azul vivo con textura de planos/blueprint y una barra cian)
- Acero claro `#F2F4F8`, bordes `#D7DCE5`, blanco.
- Óxido de viga (color de la foto de portada, vigas con primer anticorrosivo rojo) ~`#B5522F` — solo como acento puntual, si acaso.
- Tipografía: **Michroma** (ancha, técnica; parecida al logotipo) para títulos/cifras; **Saira** para texto. (Google Fonts.) En los posts los titulares van en MAYÚSCULAS, peso fuerte, con una palabra resaltada en caja azul.
- Logo: wordmark "SOGESA" en letra extendida; la "S" inicial es más grande y va dentro de un rectángulo de esquinas redondeadas (contorno), y una línea horizontal sale bajo "OGESA". Debajo, en pequeño: "Sociedad General de Aceros, S.A.". Icono de perfil: la "S" en rectángulo redondeado, cromada, sobre círculo grafito.
- Motivos gráficos: planos/blueprint (cuadrícula fina + trazos técnicos), acero, vigas, barra cian bajo bloques de texto, tarjetas blancas con titular azul y checks.

## Recursos disponibles (assets/img)
- `cover-urbanizamos.jpg` (1408×491) — foto real: vigas de acero sobre la ciudad con el eslogan ya impreso en la imagen y el logo blanco.
- `post-alambre-puas.jpg`, `post-alambre-galvanizado.jpg` (~564×700) — piezas reales de redes.
- `logo-perfil.png` (156×156, baja resolución) — icono de perfil.
Son recortes de capturas (resolución limitada). El logo oficial en vector debe sustituirse cuando Kevin lo entregue.

## Entregable
Sitio estático (index.html + css + js, sin build, sin frameworks pesados) en `/home/user/sogesa-web/`, en español, responsive, con animaciones, orientado a conseguir cotizaciones (WhatsApp / llamada / correo).
