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

WordPress es el panel de verdad. En Apariencia → Personalizar → Colegio London están las once secciones: identidad y contacto, carrusel, métricas, niveles, dirección, sellos, accesos, admisión, galería, PIE y fotografías por año.

En fotografías por año, cada curso ocupa una línea con el formato `Nombre | Profesor jefe`. Un año en blanco no aparece.

La vista de Netlify es el sitio que ven las familias. El tema de WordPress repite la misma estructura para poder editarla desde el panel. Los dos no comparten un solo almacén de textos: lo que se guarda en el navegador de la vista previa no reemplaza lo guardado en WordPress, y al revés.

## Galería y cursos

La galería muestra la foto, la categoría, el título y la fecha. El texto largo y los comentarios se abren al tocar la foto.

Debajo, «Fotografías cursos» lista los años. El año elegido se marca con una línea dorada y se muestra en grande. Los cursos se ordenan en Pre Básica, Enseñanza Básica, Media Técnico-Profesional y Jornada vespertina cuando el nombre corresponde. En pantalla ancha van en dos columnas.

## Redes, asistente y admisión

Instagram, TikTok y YouTube salen en una barra flotante. En el escritorio amplio hay una sola barra. En el teléfono, la fila queda bajo los botones de la portada.

El botón verde abre un asistente con las preguntas frecuentes del colegio. Si la pregunta no está guardada, puede responder con IA. Esa respuesta libre necesita una clave configurada en el servidor. Sin esa clave, el asistente sigue contestando las preguntas guardadas y ofrece WhatsApp.

WhatsApp del colegio: [wa.me/56939042370](https://wa.me/56939042370).

## Qué no entra al índice

`/tutorial`, `/guidelines`, `/wireframe` y `/personalizar` no deben aparecer en Google. El mapa del sitio no las incluye.

## Cómo está armado

- El sitio público es una aplicación React con Vite. Netlify la construye y la publica.
- El tema clásico de WordPress vive en `wp-theme/`. Es el que se personaliza en el panel.
- Al construir, cada página pública queda como HTML propio, con su título y su ficha. También se generan `sitemap.xml` y `robots.txt`.
- El correo público es contacto@londoncollege.cl. El nombre visible es Colegio London.

WordPress de trabajo se instala en la máquina local y no se sube al repositorio ni a Netlify. La contraseña de ese panel tampoco va en el repositorio ni en esta página.

## Crédito

El pie conserva el aviso del colegio: «© 2026 Centro Educacional Colegio London. Todos los derechos reservados.» y «La Florida, Santiago de Chile».

El sitio fue realizado por [BrainTech](https://braintech.lat).
