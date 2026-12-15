# SOGESA — Copy del sitio (one-page)

Fuente de verdad: `/home/user/sogesa-web/BRIEF.md`. Español de Honduras, tuteo, tono de obra.
Convenciones: cada texto lleva una **clave** (`seccion.campo`) para copiarlo directo al HTML. `[CONFIRMAR]` = dato a validar con Kevin antes de publicar. Nada de precios, medidas, calibres, normas, años ni clientes.

Constantes:
- `const.phone_display`: 2544-0999
- `const.phone_href`: `tel:+50425440999`
- `const.whatsapp_href`: `https://wa.me/50425440999` `<!-- TODO: confirmar número de WhatsApp -->`
- `const.email`: sikaffy93@gmail.com
- `const.facebook_href`: https://www.facebook.com/profile.php?id=100038339115752
- `const.city`: San Pedro Sula, Honduras
- `const.legal_name`: Sociedad General de Aceros, S.A.

---

## 1. SEO

- `seo.title` (60 car.): SOGESA | Acero para construcción en San Pedro Sula, Honduras
- `seo.description` (154 car.): Distribuidora de acero y materiales de construcción en San Pedro Sula. Varilla, alambre, tubo, perfiles y vigas con entrega en obra. ¡Cotiza por WhatsApp!
- `seo.og_title`: SOGESA — Urbanizamos el país, una tonelada a la vez
- `seo.og_description`: Varilla corrugada, alambre galvanizado y de púas, tubo, perfiles y vigas. Importamos, distribuimos y entregamos en tu obra. Cotiza hoy con SOGESA.
- `seo.og_image`: assets/img/cover-urbanizamos.jpg
- `seo.og_locale`: es_HN

---

## 2. Navegación

- `nav.productos`: Productos → `#productos`
- `nav.porque`: Por qué SOGESA → `#por-que`
- `nav.aplicaciones`: Aplicaciones → `#aplicaciones`
- `nav.proceso`: Cómo comprar → `#proceso`
- `nav.faq`: Preguntas → `#faq`
- `nav.contacto`: Contacto → `#contacto`
- `nav.cta`: Cotizar ahora → WhatsApp
- `nav.menu_aria_open`: Abrir menú
- `nav.menu_aria_close`: Cerrar menú

---

## 3. Hero

- `hero.eyebrow`: Distribuidora de acero · San Pedro Sula, Honduras
- `hero.title`: Urbanizamos el país, **una tonelada a la vez**  *(resaltar "una tonelada a la vez" en caja azul)*
- `hero.subtitle`: Varilla, alambre, tubo, perfiles y vigas para tu obra. Importamos, distribuimos y te lo llevamos con nuestra propia flota.
- `hero.cta_primary`: Cotiza por WhatsApp → `const.whatsapp_href`
- `hero.cta_secondary`: Llama al 2544-0999 → `const.phone_href`
- `hero.microcopy` (opcional, bajo los botones): Respuesta directa de nuestro equipo de ventas. Sin compromiso.

---

## 4. Franja / marquee (mayúsculas, separador sugerido: ◆ o una barra cian)

`marquee.items`:
1. VARILLA CORRUGADA
2. ALAMBRE GALVANIZADO
3. ALAMBRE DE PÚAS
4. TUBO REDONDO NEGRO
5. PERFILES ÁNGULO
6. VIGAS Y ACERO ESTRUCTURAL
7. ENTREGA EN OBRA
8. FLOTA PROPIA
9. COTIZACIÓN RÁPIDA
10. ¡COTIZA CON NOSOTROS!

---

## 5. Productos (`#productos`)

- `products.eyebrow`: Nuestros productos
- `products.title`: Acero para cada etapa de tu obra
- `products.intro`: Desde la cimentación hasta el cercado y los acabados metálicos: en SOGESA encuentras los materiales que necesitas para tu proyecto en un solo lugar.

### 5.1 Varilla corrugada
- `products.varilla.name`: Varilla corrugada
- `products.varilla.line`: El refuerzo de acero que le da resistencia al concreto de tu obra.
- `products.varilla.bullets`:
  - Refuerzo para columnas, vigas, losas y cimientos
  - Su corrugado mejora la adherencia con el concreto
  - Para obra residencial, comercial e industrial
- `products.varilla.cta`: Cotizar varilla

### 5.2 Alambre galvanizado
- `products.galvanizado.name`: Alambre galvanizado
- `products.galvanizado.line`: Resistencia de acero con protección de zinc contra el óxido.
- `products.galvanizado.bullets`:
  - Resistencia: cuenta con una base de acero
  - Protección: su recubrimiento de zinc ayuda a prevenir el óxido
  - Versatilidad: cercados, amarres y trabajos de construcción
- `products.galvanizado.cta`: Cotizar alambre galvanizado

### 5.3 Alambre de púas
- `products.puas.name`: Alambre de púas
- `products.puas.line`: Seguridad y delimitación para tus terrenos.
- `products.puas.bullets`:
  - Delimita terrenos y propiedades
  - Refuerza cercados existentes
  - Crea barreras de protección en diferentes espacios
- `products.puas.cta`: Cotizar alambre de púas

### 5.4 Tubo redondo negro
- `products.tubo.name`: Tubo redondo negro
- `products.tubo.line`: Un tubo de acero, múltiples aplicaciones.
- `products.tubo.bullets`:
  - Herrería: portones, barandas y pasamanos
  - Fabricación y trabajos de taller
  - Estructuras metálicas
- `products.tubo.cta`: Cotizar tubo

### 5.5 Perfiles ángulo
- `products.angulo.name`: Perfiles ángulo
- `products.angulo.line`: El perfil de acero que arma, refuerza y da forma.
- `products.angulo.bullets`:
  - Marcos, soportes y bastidores
  - Refuerzo de esquinas y uniones
  - Herrería y estructuras livianas
- `products.angulo.cta`: Cotizar perfiles ángulo

### 5.6 Material estructural / vigas
- `products.vigas.name`: Vigas y acero estructural
- `products.vigas.line`: La columna vertebral de los proyectos que levantan ciudad.
- `products.vigas.bullets`:
  - Estructuras para edificios, naves y entrepisos
  - Grandes claros con menos apoyos
  - También como elemento de diseño arquitectónico a la vista
- `products.vigas.cta`: Cotizar vigas

### 5.7 Y más materiales de construcción
- `products.mas.name`: Y más materiales de construcción
- `products.mas.line`: ¿No ves lo que buscas? Pregúntanos.
- `products.mas.bullets`:
  - Comercializamos materiales de construcción en su totalidad
  - Arma tu pedido completo en una sola cotización
  - Te confirmamos disponibilidad por WhatsApp
- `products.mas.cta`: Consultar otro material

Mensaje prellenado de WhatsApp por tarjeta (`products.*.wa_text`):
`Hola SOGESA, quiero cotizar {producto}. Mi obra/empresa es: ___ . Cantidad aproximada: ___ .`

---

## 6. ¿Por qué SOGESA? (`#por-que`)

- `why.eyebrow`: ¿Por qué SOGESA?
- `why.title`: Tu proveedor de acero, **de la bodega a tu obra**
- `why.intro`: Somos Sociedad General de Aceros: comercializamos, importamos y distribuimos materiales de construcción desde San Pedro Sula.

1. `why.p1.title`: Importación y distribución directa
   `why.p1.text`: Importamos y distribuimos nosotros mismos. Menos intermediarios entre el acero y tu proyecto.
2. `why.p2.title`: Acero para toda la obra
   `why.p2.text`: Varilla, alambre, tubo, perfiles y vigas en un mismo proveedor. Cotizas todo en un solo pedido.
3. `why.p3.title`: Flota propia desde San Pedro Sula
   `why.p3.text`: Contamos con bodega y camiones de reparto propios para llevar tu material hasta la obra.
4. `why.p4.title`: Cotización rápida y directa
   `why.p4.text`: Escríbenos por WhatsApp o llámanos al 2544-0999 y te atiende directamente nuestro equipo de ventas.

- `why.cta`: Cotiza con nosotros

---

## 7. El acero en tu proyecto (`#aplicaciones`)

- `apps.eyebrow`: Aplicaciones
- `apps.title`: El acero en tu proyecto
- `apps.intro`: El acero está presente en cada tipo de obra. Esto es lo que te ofrecemos según lo que estás construyendo.

1. `apps.residencial.title`: Construcción residencial
   `apps.residencial.text`: Casas, ampliaciones y segundas plantas. Varilla para cimientos, columnas y losas, y alambre para amarres.
   `apps.residencial.products`: Varilla corrugada · Alambre galvanizado
2. `apps.comercial.title`: Comercial y edificios
   `apps.comercial.text`: Locales, bodegas y edificios que necesitan estructura sólida y entregas a tiempo en obra.
   `apps.comercial.products`: Vigas · Acero estructural · Varilla corrugada
3. `apps.cercados.title`: Cercados y seguridad perimetral
   `apps.cercados.text`: Delimita y protege terrenos, fincas y proyectos con cercos resistentes.
   `apps.cercados.products`: Alambre de púas · Alambre galvanizado · Tubo
4. `apps.diseno.title`: Herrería y diseño arquitectónico
   `apps.diseno.text`: El acero se integra a la perfección con madera, vidrio, concreto y más. Ideal para estructuras a la vista, portones, barandas y fachadas.
   `apps.diseno.products`: Tubo redondo negro · Perfiles ángulo · Vigas

- `apps.cta`: Cuéntanos de tu proyecto

---

## 8. Proceso de compra (`#proceso`)

- `process.eyebrow`: Cómo comprar
- `process.title`: De la cotización a tu obra en 4 pasos

1. `process.s1.title`: Cotiza
   `process.s1.text`: Escríbenos por WhatsApp, llámanos o llena el formulario con el material y la cantidad.
2. `process.s2.title`: Confirmamos
   `process.s2.text`: Te confirmamos disponibilidad y precio de tu pedido.
3. `process.s3.title`: Preparamos
   `process.s3.text`: Alistamos tu material en bodega, listo para despacho.
4. `process.s4.title`: Entregamos
   `process.s4.text`: Lo llevamos a tu obra con nuestra flota o lo retiras en bodega.

- `process.cta`: Empezar mi cotización

---

## 9. Banda del eslogan (foto de portada)

- `band.image`: assets/img/cover-urbanizamos.jpg
- `band.alt`: Vigas de acero estructural con primer anticorrosivo rojo en lo alto de una obra, con edificios de la ciudad al fondo y el eslogan de SOGESA "Urbanizamos el país, una tonelada a la vez".
- `band.text` (si se superpone texto; la foto ya trae el eslogan impreso, así que preferir solo un CTA): Urbanizamos el país, una tonelada a la vez.
- `band.cta`: Cotiza tu acero hoy

---

## 10. Cifras (contadores animados)

- `stats.title`: SOGESA en números

1. `stats.s1.value`: 3.3K · `stats.s1.label`: seguidores en Facebook · [CONFIRMAR cifra actual al publicar]
2. `stats.s2.value`: 6+ · `stats.s2.label`: líneas de acero para tu obra
3. `stats.s3.value`: 4 · `stats.s3.label`: pasos de la cotización a tu obra
4. `stats.s4.value`: 1 · `stats.s4.label`: mensaje para cotizar todo tu pedido

Alternativa si Kevin la confirma: `X` camiones de reparto propios [CONFIRMAR cantidad].

---

## 11. Preguntas frecuentes (`#faq`)

- `faq.title`: Preguntas frecuentes

1. `faq.q1`: ¿Cómo pido una cotización?
   `faq.a1`: Escríbenos por WhatsApp, llámanos al 2544-0999 o llena el formulario de esta página. Indícanos el material, la cantidad aproximada y dónde es tu obra.
2. `faq.q2`: ¿Hacen entregas en obra?
   `faq.a2`: Sí, contamos con flota propia de camiones de reparto desde San Pedro Sula. Consúltanos por WhatsApp la cobertura y condiciones de entrega para tu zona.
3. `faq.q3`: ¿Puedo retirar el material en bodega?
   `faq.a3`: Sí. Al confirmar tu pedido te indicamos cuándo está listo y cómo retirarlo en nuestra bodega de San Pedro Sula.
4. `faq.q4`: ¿Venden a constructoras, ferreterías y también a particulares?
   `faq.a4`: Atendemos tanto proyectos grandes como obras particulares. Cuéntanos qué necesitas y te preparamos la cotización.
5. `faq.q5`: ¿Qué medidas y formas de pago manejan?
   `faq.a5`: Las medidas disponibles, precios y formas de pago dependen del producto y del pedido. Consúltanos por WhatsApp y te damos la información actualizada.

---

## 12. CTA final + contacto + formulario (`#contacto`)

- `cta.eyebrow`: ¿Listo para empezar?
- `cta.title`: Encuentra los materiales que necesitas para tus proyectos. **¡Cotiza con nosotros!**
- `cta.subtitle`: Mándanos tu lista y te respondemos con disponibilidad y precio.
- `cta.btn_whatsapp`: Cotizar por WhatsApp
- `cta.btn_call`: Llamar al 2544-0999

Bloque de contacto:
- `contact.title`: Contáctanos
- `contact.phone_label`: Teléfono · `contact.phone`: 2544-0999
- `contact.whatsapp_label`: WhatsApp · `contact.whatsapp`: Escríbenos aquí
- `contact.email_label`: Correo · `contact.email`: sikaffy93@gmail.com
- `contact.location_label`: Ubicación · `contact.location`: San Pedro Sula, Honduras
- `contact.facebook_label`: Facebook · `contact.facebook`: Síguenos en Facebook

Formulario de cotización:
- `form.title`: Arma tu cotización
- `form.intro`: Llena los datos y te abrimos WhatsApp con tu mensaje listo para enviar.
- `form.name.label`: Nombre · `form.name.placeholder`: Tu nombre completo
- `form.phone.label`: Teléfono · `form.phone.placeholder`: Ej. 9999-9999
- `form.company.label`: Empresa u obra (opcional) · `form.company.placeholder`: Constructora, ferretería o proyecto
- `form.product.label`: Producto
- `form.product.options`:
  - Selecciona un producto *(placeholder, deshabilitado)*
  - Varilla corrugada
  - Alambre galvanizado
  - Alambre de púas
  - Tubo redondo negro
  - Perfiles ángulo
  - Vigas / acero estructural
  - Varios productos
  - Otro material de construcción
- `form.qty.label`: Cantidad aproximada · `form.qty.placeholder`: Ej. 50 varillas, 10 rollos, 2 toneladas
- `form.message.label`: Mensaje · `form.message.placeholder`: Medidas, dirección de la obra, fecha en que lo necesitas…
- `form.submit`: Enviar cotización por WhatsApp
- `form.note`: Al enviar se abrirá WhatsApp con tu mensaje armado. Solo tienes que darle "Enviar".
- `form.error_required`: Completa este campo para continuar.
- `form.error_phone`: Escribe un número de teléfono válido.
- `form.wa_template`:
  ```
  Hola SOGESA, quiero cotizar:
  • Producto: {producto}
  • Cantidad aproximada: {cantidad}
  • Nombre: {nombre}
  • Teléfono: {telefono}
  • Empresa/obra: {empresa}
  • Detalles: {mensaje}
  ```
  *(omitir las líneas vacías opcionales)*

---

## 13. Footer

- `footer.tagline`: Urbanizamos el país, una tonelada a la vez.
- `footer.about`: Comercialización, distribución e importación de materiales de construcción desde San Pedro Sula, Honduras.
- `footer.copyright`: © 2026 Sociedad General de Aceros, S.A. Todos los derechos reservados.
- `footer.links_title`: Navegación (reusar claves `nav.*`)
- `footer.contact_title`: Contacto (reusar `contact.*`)

---

## 14. Textos alt y aria-labels

Imágenes (`assets/img`):
- `alt.cover`: (ver `band.alt`) Vigas de acero estructural con primer anticorrosivo rojo en lo alto de una obra, con edificios de la ciudad al fondo y el eslogan de SOGESA "Urbanizamos el país, una tonelada a la vez".
- `alt.puas`: Alambre de púas tensado en un poste de concreto. Publicación de SOGESA: "¿Para qué sirve el alambre de púas?"
- `alt.galvanizado`: Publicación de SOGESA con las 3 ventajas del alambre galvanizado: resistencia, protección y versatilidad.
- `alt.logo`: SOGESA, Sociedad General de Aceros (logo)
- `alt.logo_footer`: SOGESA (decorativo si va junto al nombre en texto: `alt=""`)

aria-labels:
- `aria.whatsapp_float`: Cotizar por WhatsApp con SOGESA
- `aria.back_to_top`: Volver arriba
- `aria.call`: Llamar a SOGESA al 2544-0999
- `aria.email`: Enviar correo a SOGESA
- `aria.facebook`: Ver SOGESA en Facebook (se abre en una pestaña nueva)
- `aria.marquee`: Productos y servicios de SOGESA *(marcar la cinta duplicada con `aria-hidden="true"`)*
- `aria.product_cta`: Cotizar {producto} por WhatsApp
- `aria.faq_toggle`: Mostrar u ocultar respuesta

---

## Pendientes para Kevin

1. **Número de WhatsApp real** (hoy se usa provisional `50425440999`, el mismo fijo; confirmar si es línea de WhatsApp Business o hay otro celular).
2. **Dirección exacta de bodega/oficina** y enlace de Google Maps.
3. **Horario de atención** (lunes a sábado, horas) para mostrarlo en contacto y FAQ.
4. **Cobertura de entrega**: zonas/ciudades a las que llega la flota y si tiene costo o pedido mínimo.
5. **Formas de pago y crédito** a empresas (para responder FAQ 5 con más precisión).
6. **Logo vectorial** (SVG/AI/PDF) en versión color y blanca; el actual es una captura de 156×156.
7. **Razón social exacta**: el brief dice "Sociedad General de **Aceros**, S.A.", pero las piezas de Facebook muestran "Sociedad General de **Acero**, S.A." bajo el logo. Confirmar cuál es la correcta.
8. **Fotos reales**: bodega, inventario (varilla, vigas, tubo), camiones de la flota cargando/entregando, equipo de trabajo. Ideal horizontales y en alta resolución.
9. **Fotos por producto** para las 7 tarjetas (o permiso para usar fotos genéricas de stock).
10. **Cifras verificables** para los contadores: cantidad de camiones, años de operación, proyectos/clientes atendidos (solo si se pueden afirmar).
11. **Correo**: confirmar si se usará sikaffy93@gmail.com o un correo corporativo (@sogesahn.com).
12. **Otras redes** (Instagram, TikTok, LinkedIn) si existen.
13. **Lista completa de productos** adicionales ("y más materiales de construcción") para mencionarlos en la tarjeta 5.7 y en el select del formulario.
