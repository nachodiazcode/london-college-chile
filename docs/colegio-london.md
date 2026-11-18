# Colegio London — sitio web

Centro Educacional Colegio London, en La Florida. El sitio público está en [london-college-chile.netlify.app](https://london-college-chile.netlify.app). Esta página es la documentación del proyecto y de lo que el colegio gana con él.

El mismo archivo se publica en [london-college-chile.netlify.app/docs/colegio-london.md](https://london-college-chile.netlify.app/docs/colegio-london.md).

## Beneficios

### Para las familias

- Cada tema tiene su página: admisión, contacto, PIE, galería, corporación, sellos y comunidad. Una persona que busca el colegio no cae siempre en la misma portada.
- La oferta queda dicha con los nombres del colegio: Pre Básica (NT1 y NT2), Enseñanza Básica, tres modalidades técnico-profesionales y dos especialidades de jornada vespertina.
- El colegio se presenta como educación 100% gratuita y reconocida por el MINEDUC, con una sola sede: San José de la Estrella #603, La Florida.
- Admisión 2027 tiene su página, con los pasos para postular y un llamado a WhatsApp.
- El PIE explica el acompañamiento desde Pre Básica hasta IV Medio.
- Contacto muestra dirección, teléfono +56 2 2282 3235, contacto@londoncollege.cl y el horario de atención: lunes a jueves de 08:00 a 17:30 y viernes de 08:00 a 14:00.
- En el teléfono, los botones de Instagram, TikTok y YouTube quedan junto a los llamados de la portada, no escondidos al final de la pantalla.

### Para quien administra el colegio

- Los textos, las fotos, las métricas, los sellos y los cursos por año se editan sin tocar código, en Apariencia → Personalizar.
- Hay once secciones de contenido. Un año de curso vacío no se muestra. Un sello sin título tampoco. Una red social sin enlace tampoco.
- La galería se filtra por Vida Escolar, Modalidades TP, Infraestructura y Deporte y Cultura. La foto se abre en grande, con su texto.
- Los cursos de cada año quedan agrupados por nivel. Si todo el nivel comparte profesor jefe, el nombre se escribe una vez. Si los tutores son distintos, cada curso muestra el suyo.
- El formulario de contacto, en WordPress, guarda el mensaje en el panel para que no dependa solo del correo.
- Quien no inició sesión no ve los botones de editar, agregar o quitar fotografías.

### Para Google

- Inicio, Corporación, Admisión, Sellos, PIE, Comunidad, Galería y Contacto entregan su propio título, descripción, dirección canónica y ficha del colegio (nombre, dirección, teléfono y redes).
- El mapa del sitio está en [london-college-chile.netlify.app/sitemap.xml](https://london-college-chile.netlify.app/sitemap.xml).
- Las direcciones antiguas (`/nosotros`, `/niveles`, `/pei`, `/accesos`) redirigen a la página vigente, para no repartir la visita entre dos URL.
- El tutorial, la guía interna y el acceso de edición quedan fuera del índice.

Estas piezas le permiten a Google leer cada página por separado. El primer puesto también depende de un dominio propio (por ejemplo `.cl`), de registrar el sitio en Google Search Console, de enviar el mapa, de los enlaces que apunten al colegio y del tiempo que Google tarde en recorrerlo.

## Lo último que se hizo

El último cambio de fondo fue el SEO del sitio público. Antes, las ocho páginas compartían un solo HTML vacío: el título y la descripción aparecían después de ejecutar JavaScript. Ahora cada ruta pública se publica con su propio encabezado.

En la misma etapa se rehízo el listado de cursos de la galería: el año queda como título, los cursos se agrupan por nivel y, si el profesor jefe es el mismo, se escribe una sola vez.

Gatsby no está instalado. No reemplaza a Vite ni al tema de WordPress. La mejora que suele pedirse de Gatsby —entregar HTML listo, sin esperar al JavaScript— quedó cubierta en el encabezado de cada página. El cuerpo visible de la página sigue armándose con React.

### Beneficios de este SEO

- Admisión, contacto, PIE y el resto ya no compiten entre sí con el mismo título.
- Un buscador que lee el HTML inicial ve el nombre del colegio, la dirección en La Florida, el teléfono y las redes, sin ejecutar la aplicación.
- El mapa del sitio le dice a Google cuáles son las ocho páginas que sí importan.
- Las direcciones viejas no dividen la visita: `/nosotros` llega a Corporación, `/niveles` a Admisión, `/pei` a Sellos y `/accesos` a Comunidad.
- Las páginas internas de edición no se ofrecen al índice.
- Al pasar de Inicio a Contacto dentro del sitio, la pestaña del navegador cambia al título de esa página.

### Gatsby, y qué ya cubre este sitio

Gatsby genera cada página como HTML en el momento de construir el sitio. Eso ayuda al SEO porque el primer archivo que recibe Google ya trae el contenido. En este proyecto esa parte útil se hizo dentro de la construcción actual, sin cambiar de herramienta.

| | Antes | Ahora | Si se usara Gatsby |
| --- | --- | --- | --- |
| Título y descripción | Uno solo para todo el sitio | Uno distinto por página, en el HTML inicial | También uno por página |
| Dirección canónica y ficha del colegio | No viajaban en el primer HTML | Van en cada página pública | También |
| Mapa y robots | No | `sitemap.xml` y `robots.txt` | También se pueden generar |
| Texto visible de la página | Solo después de JavaScript | El título y la descripción van en el HTML; el resto de la página sigue en JavaScript | El texto de la página iría completo en el HTML |
| Cómo se mantiene | React y el tema de WordPress | Igual que ahora | Habría que rehacer el sitio en otro framework |

No se agregó Gatsby porque obligaría a reemplazar la aplicación que Netlify ya publica, y el tema de WordPress seguiría aparte. El encabezado que Google lee quedó resuelto. El texto largo de cada sección todavía depende de JavaScript: esa es la diferencia real que Gatsby aportaría, y también la que habría que volver a construir.

### Cómo probar las mejoras

Estas pruebas miran el HTML que llega antes de que corra JavaScript. En el navegador, «Ver código fuente» muestra ese archivo. «Inspeccionar» muestra la página ya armada y no sirve para esta prueba.

1. Abrir el código fuente de [Admisión](https://london-college-chile.netlify.app/admision). El título debe ser `Admisión 2027 — Colegio London en La Florida`. La dirección canónica debe ser `https://london-college-chile.netlify.app/admision`. Debe haber una sola descripción y una ficha `EducationalOrganization` con San José de la Estrella 603.
2. Repetir con [Contacto](https://london-college-chile.netlify.app/contacto). El título debe ser `Contacto y ubicación — Colegio London`. No debe repetir el título de la portada.
3. Abrir [el mapa](https://london-college-chile.netlify.app/sitemap.xml). Deben aparecer ocho direcciones: inicio, corporación, admisión, sellos, PIE, comunidad, galería y contacto. Tutorial y personalizar no van.
4. Abrir [robots.txt](https://london-college-chile.netlify.app/robots.txt). Debe nombrar el mapa y bloquear `/tutorial`, `/guidelines`, `/wireframe`, `/personalizar`, `/documentacion`, `/wp-admin` y `/wp-login`.
5. Entrar a `https://london-college-chile.netlify.app/nosotros`. El navegador debe quedar en `/corporacion`. Lo mismo con `/niveles` hacia `/admision`, `/pei` hacia `/sellos` y `/accesos` hacia `/comunidad`.
6. Entrar a `/tutorial`. En el código fuente, robots debe decir `noindex,nofollow`.
7. En la portada, hacer clic en Contacto. La pestaña del navegador debe pasar a `Contacto y ubicación — Colegio London` sin recargar el sitio entero.
8. En [la galería](https://london-college-chile.netlify.app/galeria), bajar hasta «Fotografías cursos». El año se lee en grande, los cursos están en dos columnas en el escritorio y el profesor jefe del nivel aparece una vez si es el mismo para todos.

Desde la terminal, la misma comprobación del HTML:

```bash
curl -s https://london-college-chile.netlify.app/admision | grep -o '<title>[^<]*</title>'
curl -sI https://london-college-chile.netlify.app/nosotros | grep -i location
curl -s https://london-college-chile.netlify.app/sitemap.xml | grep -c '<loc>'
```

El primer comando debe imprimir el título de Admisión 2027. El segundo debe mostrar `/corporacion`. El tercero debe imprimir `8`.

Para ver la ficha como la lee Google, pegar la URL de Admisión en la [prueba de resultados enriquecidos](https://search.google.com/test/rich-results?url=https://london-college-chile.netlify.app/admision). Debe reconocer la organización educativa. Esa prueba no dice en qué puesto va a aparecer el colegio.

La diferencia con Gatsby se prueba así: en el código fuente de Admisión está el título y un resumen dentro de `<noscript>`. El texto visible de los niveles y del bloque de postulación no está en ese archivo; aparece cuando carga JavaScript. Si algún día el cuerpo completo estuviera en el HTML inicial, esta búsqueda dentro del código fuente encontraría frases de la página sin ejecutar nada. Hoy no las encuentra, y eso es esperado.

El paso que sí mueve el puesto en Google, y que no se resuelve con otra herramienta, es registrar el dominio en [Search Console](https://search.google.com/search-console) y enviar `https://london-college-chile.netlify.app/sitemap.xml`.

## Páginas públicas

| Ruta | Para qué sirve |
| --- | --- |
| `/` | Portada: carrusel, métricas, niveles y el bloque de admisión |
| `/corporacion` | Corporación y dirección |
| `/admision` | Admisión 2027, niveles y el mismo bloque de postulación |
| `/sellos` | Sellos del Proyecto Educativo Institucional |
| `/pie` | Programa de Integración Escolar |
| `/comunidad` | Portales de apoderados, estudiantes, UTP y convivencia |
| `/galeria` | Fotografías y listado de cursos por año |
| `/contacto` | Dirección, teléfono, horario y mapa |

El bloque rojo «Sé parte de la familia Colegio London» está solo en Inicio y Admisión.

## Oferta formativa

Estos nombres no se intercambian:

- Pre Básica es NT1 y NT2.
- Enseñanza Media tiene tres modalidades técnico-profesionales: Gastronomía, Recursos Humanos y Contabilidad. No se llaman especialidades.
- La jornada vespertina tiene dos especialidades: Cuidados del Adulto Mayor y Manipulación de Alimentos.
- Hay una sede: San José de la Estrella #603, La Florida.
- El titular formativo es «Educación Humanística-Científica y Técnico-Profesional».
- Las cifras de la portada son 550+ alumnos, 3 modalidades TP, 75+ profesionales y 30+ años en La Florida.

## Cómo se actualiza el contenido

El panel de producción está en `/personalizar`. Las rutas `/wp-admin` y `/wp-login.php` redirigen a ese acceso. No requiere un hosting adicional ni ejecuta WordPress.

Inicia sesión, edita los textos y fotografías en la vista previa y pulsa **Publicar**. Los cambios se guardan en Netlify Blobs y se cargan para todos los visitantes, incluso después de un nuevo despliegue. Los cambios sin publicar se pierden al recargar. Restaurar carga los valores iniciales como borrador; también requiere Publicar.

El servidor valida una cookie de sesión segura antes de guardar. La sesión dura ocho horas. Las credenciales se configuran como `EDITOR_USER` y `EDITOR_PASSWORD` en las variables de entorno de Netlify, con contexto Production (el plan gratuito usa todos los alcances; no tienen prefijo `VITE_` y no se exportan al navegador). No se incluyen en el código del navegador. Cada contexto de despliegue utiliza un almacén independiente.

Las fotografías pueden subirse desde el equipo o añadirse mediante URL. El conjunto de contenido publicado admite hasta 4 MB; para más fotografías, usa enlaces de imágenes alojadas. Si otra sesión publicó antes, el panel pide recargar para evitar sobrescribir sus cambios.

El tema de WordPress permanece como alternativa para otro hosting. Los mensajes de contacto de la vista React continúan guardándose solo en el navegador y no forman parte del contenido compartido.

## Galería y cursos

La galería muestra la foto, la categoría, el título y la fecha. El texto largo y los comentarios se abren al tocar la foto.

Debajo, «Fotografías cursos» lista los años. El año elegido se marca con una línea dorada y se muestra en grande. Los cursos se ordenan en Pre Básica, Enseñanza Básica, Media Técnico-Profesional y Jornada vespertina cuando el nombre corresponde. En pantalla ancha van en dos columnas.

## Redes, asistente y admisión

Instagram, TikTok y YouTube salen en una barra flotante. En el escritorio amplio hay una sola barra. En el teléfono, la fila queda bajo los botones de la portada.

El botón verde abre un asistente con las preguntas frecuentes del colegio. Si la pregunta no está guardada, puede responder con IA. Esa respuesta libre necesita una clave configurada en el servidor. Sin esa clave, el asistente sigue contestando las preguntas guardadas y ofrece WhatsApp.

WhatsApp del colegio: [wa.me/56939042370](https://wa.me/56939042370).

## Qué no entra al índice

`/tutorial`, `/guidelines`, `/wireframe`, `/personalizar` y `/documentacion` no deben aparecer en Google. El mapa del sitio no las incluye. `/documentacion` sí está en el pie, para quien quiera leer diseño y desarrollo.

## Cómo está armado

- El sitio público es una aplicación React con Vite. Netlify la construye y la publica.
- El tema clásico de WordPress vive en `wp-theme/`. Es el que se personaliza en el panel.
- Al construir, cada página pública queda como HTML propio, con su título y su ficha. También se generan `sitemap.xml` y `robots.txt`.
- El correo público es contacto@londoncollege.cl. El nombre visible es Colegio London.

WordPress de trabajo se instala en la máquina local y no se sube al repositorio ni a Netlify. La contraseña de ese panel tampoco va en el repositorio ni en esta página.

## Crédito

El pie conserva el aviso del colegio: «© 2026 Centro Educacional Colegio London. Todos los derechos reservados.» y «La Florida, Santiago de Chile».

El sitio fue realizado por [BrainTech](https://braintech.lat).
